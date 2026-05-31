from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import core_logic
from typing import List, Optional

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ProductIngest(BaseModel):
    label: str
    platform: str
    ai_creative_angle: str
    supplier_cost: float
    cogs: float
    reference_id: str

@app.get("/products")
def get_products():
    return core_logic.get_dashboard_data()

@app.post("/products/ingest")
def ingest_product(product: ProductIngest):
    try:
        product_id = core_logic.ingest_product(
            product.label, 
            product.platform, 
            product.ai_creative_angle, 
            product.supplier_cost, 
            product.cogs, 
            product.reference_id
        )
        return {"product_id": product_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/products/{product_id}/advance")
def advance_fulfillment(product_id: str):
    result = core_logic.advance_fulfillment(product_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result

@app.delete("/products/{product_id}")
def delete_product(product_id: str):
    try:
        core_logic.run_sql(f"DELETE FROM fulfillment_nodes WHERE product_id = '{product_id}'")
        core_logic.run_sql(f"DELETE FROM variants WHERE product_id = '{product_id}'")
        core_logic.run_sql(f"DELETE FROM products WHERE id = '{product_id}'")
        return {"status": "deleted"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/summary")
def get_summary():
    return core_logic.get_summary()

@app.get("/health")
def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
