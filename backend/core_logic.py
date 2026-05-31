import subprocess
import json
import uuid
from datetime import datetime

FULFILLMENT_STATUSES = [
    'Order Processed',
    'Supplier Factory Ingest',
    'Tracking Code Injected',
    'International Customs Clear',
    'Last-Mile Payout Released'
]

def run_sql(sql):
    result = subprocess.run(['team-db', sql], capture_output=True, text=True)
    if result.returncode != 0:
        return {"error": result.stderr}
    try:
        return json.loads(result.stdout)
    except json.JSONDecodeError:
        return result.stdout

def ingest_product(label, platform, ai_creative_angle, supplier_cost, cogs, reference_id):
    product_id = str(uuid.uuid4())
    # Insert product
    run_sql(f"INSERT INTO products (id, label, platform, ai_creative_angle, supplier_cost) VALUES ('{product_id}', '{label}', '{platform}', '{ai_creative_angle}', {supplier_cost})")
    
    # Calculate initial margin status (dummy logic for now)
    margin_status = "STABLE / OPTIMIZE"
    
    # Insert variant
    variant_id = str(uuid.uuid4())
    run_sql(f"INSERT INTO variants (id, product_id, reference_id, cogs, margin_status) VALUES ('{variant_id}', '{product_id}', '{reference_id}', {cogs}, '{margin_status}')")
    
    # Initialize fulfillment node
    node_id = str(uuid.uuid4())
    run_sql(f"INSERT INTO fulfillment_nodes (id, product_id, status) VALUES ('{node_id}', '{product_id}', 'Order Processed')")
    
    return product_id

def calculate_margin_status(cogs, revenue):
    if cogs == 0: return "UNKNOWN"
    ratio = revenue / cogs
    if ratio > 3.0:
        return "SCALE OUT / HIGH ROI"
    elif ratio < 1.5:
        return "AD SPEND BURN / FLAG"
    else:
        return "STABLE / OPTIMIZE"

def advance_fulfillment(product_id):
    # Get current status
    res = run_sql(f"SELECT status FROM fulfillment_nodes WHERE product_id = '{product_id}'")
    if not res or "error" in res:
        return {"error": "Product not found or SQL error"}
    
    current_status = res[0]['status']
    try:
        current_index = FULFILLMENT_STATUSES.index(current_status)
    except ValueError:
        return {"error": f"Invalid status: {current_status}"}
    
    if current_index < len(FULFILLMENT_STATUSES) - 1:
        next_status = FULFILLMENT_STATUSES[current_index + 1]
        run_sql(f"UPDATE fulfillment_nodes SET status = '{next_status}', updated_at = CURRENT_TIMESTAMP WHERE product_id = '{product_id}'")
        return {"new_status": next_status}
    else:
        return {"status": "Already at final stage"}

def get_summary():
    products = run_sql("SELECT count(*) as count FROM products")
    variants = run_sql("SELECT count(*) as count FROM variants")
    
    # Dummy revenue/margin for now, could be calculated from variants
    total_revenue = 1248392.00
    net_margin = 38.2
    
    return {
        "total_revenue": total_revenue,
        "net_margin": net_margin,
        "active_skus": products[0]['count'] if products else 0
    }

def get_dashboard_data():
    products = run_sql("SELECT p.*, v.cogs, v.margin_status, v.reference_id, f.status as fulfillment_status FROM products p JOIN variants v ON p.id = v.product_id JOIN fulfillment_nodes f ON p.id = f.product_id")
    return products
