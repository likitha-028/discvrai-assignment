from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from products import products

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/images", StaticFiles(directory="images"), name="images")

@app.get("/api/products")
def get_products():
    return products

@app.post("/api/ask")
def ask_ai(payload: dict):
    query = payload.get("query", "").lower()

    if "budget" in query or "cheap" in query:
        filtered = [p for p in products if p["price"] < 40000]
        summary = "These are affordable products suitable for a budget."
    elif "laptop" in query:
        filtered = [p for p in products if p["category"] == "Laptop"]
        summary = "Here are some laptop options."
    elif "mobile" in query:
        filtered = [p for p in products if p["category"] == "Mobile"]
        summary = "Here are some mobile phone options."
    else:
        filtered = products
        summary = "Showing all available products."

    return {
        "summary": summary,
        "productIds": [p["id"] for p in filtered]
    }