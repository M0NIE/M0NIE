import subprocess
import json
import uuid
from datetime import datetime

def run_sql(sql):
    print(f"Running SQL: {sql}")
    result = subprocess.run(['team-db', sql], capture_output=True, text=True)
    if result.returncode != 0:
        print(f"Error running SQL: {sql}")
        print(result.stderr)
        return None
    try:
        res = json.loads(result.stdout)
        print(f"Result: {res}")
        return res
    except json.JSONDecodeError:
        print(f"Result: {result.stdout}")
        return result.stdout

def ingest_product(id, label, platform, ai_creative_angle, supplier_cost, variants_data):
    # Insert product
    run_sql(f"INSERT INTO products (id, label, platform, ai_creative_angle, supplier_cost) VALUES ('{id}', '{label}', '{platform}', '{ai_creative_angle}', {supplier_cost})")
    
    # Insert variants
    for variant in variants_data:
        variant_id = str(uuid.uuid4())
        run_sql(f"INSERT INTO variants (id, product_id, reference_id, cogs, margin_status) VALUES ('{variant_id}', '{id}', '{variant['reference_id']}', {variant['cogs']}, '{variant['margin_status']}')")
    
    # Initialize fulfillment node
    node_id = str(uuid.uuid4())
    run_sql(f"INSERT INTO fulfillment_nodes (id, product_id, status) VALUES ('{node_id}', '{id}', 'Order Processed')")

def main():
    products = [
        {
            "id": "prod-1",
            "label": "AuraGlow LED Wand",
            "platform": "TikTok Shop",
            "ai_creative_angle": "Focus on rapid skin rejuvenation",
            "supplier_cost": 4.50,
            "variants": [
                {"reference_id": "DS-8812", "cogs": 4.50, "margin_status": "SCALE OUT / HIGH ROI"}
            ]
        },
        {
            "id": "prod-2",
            "label": "OrthoComfort Orthopedic Pillow",
            "platform": "Meta",
            "ai_creative_angle": "Pain-free sleep in 7 days",
            "supplier_cost": 12.10,
            "variants": [
                {"reference_id": "DS-4402", "cogs": 12.10, "margin_status": "SUPPLIER DELAY / HOLD"}
            ]
        },
        {
            "id": "prod-3",
            "label": "Titanium Tactical Wallet V2",
            "platform": "Google Shopping",
            "ai_creative_angle": "Indestructible minimalist carry",
            "supplier_cost": 6.20,
            "variants": [
                {"reference_id": "DS-9910", "cogs": 6.20, "margin_status": "SCALE OUT / HIGH ROI"}
            ]
        },
        {
            "id": "prod-4",
            "label": "HydroSonic Teeth Whitener",
            "platform": "TikTok Shop",
            "ai_creative_angle": "Professional results at home",
            "supplier_cost": 8.90,
            "variants": [
                {"reference_id": "DS-1102", "cogs": 8.90, "margin_status": "AD SPEND BURN / FLAG"}
            ]
        }
    ]

    for p in products:
        ingest_product(p['id'], p['label'], p['platform'], p['ai_creative_angle'], p['supplier_cost'], p['variants'])

if __name__ == "__main__":
    main()
