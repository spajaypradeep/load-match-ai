from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="LoadMatch AI Engine")

# ENABLE CORS (Allows your React app to talk to Python)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, set to your React port (e.g. http://localhost:5173)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- DATA MODELS ---
class TripRequest(BaseModel):
    driverName: str
    startCity: str
    endCity: str
    truckType: str
    availableCapacity: float

# Dummy Database of Posted MSME Cargo (In a full app, this comes from DB)
MOCK_CARGO_DATABASE = [
    {
        "id": 1,
        "cargoName": "Cotton Bales - Apex Textiles",
        "pickupCity": "Hosur",
        "dropCity": "Chennai",
        "weight": 3.5,
        "detourKm": 4.2,
        "basePayout": 12500
    },
    {
        "id": 2,
        "cargoName": "Auto Parts - Horizon Ltd",
        "pickupCity": "Sriperumbudur",
        "dropCity": "Chennai",
        "weight": 4.0,
        "detourKm": 1.5,
        "basePayout": 8900
    },
    {
        "id": 3,
        "cargoName": "Spices & Food Items - GreenAgro",
        "pickupCity": "Vellore",
        "dropCity": "Chennai",
        "weight": 8.0,
        "detourKm": 12.0,
        "basePayout": 18000
    }
]

# --- AI MATCHING & CALCULATIONS ---
def calculate_co2_savings(detour_km: float, weight_tons: float) -> float:
    """
    Calculates carbon emissions saved by preventing an empty return trip.
    Avg diesel truck emits ~0.9 kg CO2 per km run empty.
    """
    co2_saved = round((150 - detour_km) * 0.85, 1) # Assumes avg 150km return trip
    return max(co2_saved, 10.0)

@app.get("/")
def read_route():
    return {"status":"FastAPI is running successfully on vercel!"}
def home():
    return {"status": "LoadMatch AI Engine Running"}

@app.post("/api/match-loads")
def match_loads(trip: TripRequest):
    """
    Matches returning trucks with available business loads
    based on weight capacity and route alignment.
    """
    results = []
    
    for cargo in MOCK_CARGO_DATABASE:
        # 1. Filter out cargo that exceeds truck capacity
        if cargo["weight"] <= trip.availableCapacity:
            
            # 2. Calculate AI Match Score based on Detour Distance
            # Less detour = Higher match score
            match_score = max(70, int(98 - (cargo["detourKm"] * 2)))
            co2_saved = calculate_co2_savings(cargo["detourKm"], cargo["weight"])
            
            results.append({
                "id": cargo["id"],
                "cargoName": cargo["cargoName"],
                "pickupCity": cargo["pickupCity"],
                "dropCity": cargo["dropCity"],
                "weight": cargo["weight"],
                "detourKm": cargo["detourKm"],
                "payout": cargo["basePayout"],
                "co2SavedKg": co2_saved,
                "matchScore": match_score
            })
            
    # Sort matches by highest score first
    results.sort(key=lambda x: x["matchScore"], reverse=True)
    return {"status": "success", "matches": results}
