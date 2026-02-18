"""
4Merch Quick Order Example (Python)

Search for products, generate a mockup, and place an order.
Run: python examples/quick-order.py
"""

import os
import requests

API_KEY = os.environ.get("FOURMERCH_API_KEY", "4m_test_sk_xxx")
BASE = "https://4merch.ai/api/v1"
HEADERS = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json",
}


def main():
    # 1. Search for products
    print("🔍 Searching for black hoodies...")
    resp = requests.get(f"{BASE}/products/search", params={"q": "black heavyweight hoodie", "qty": 50}, headers=HEADERS)
    products = resp.json()["products"]
    hoodie = products[0]
    print(f"   Found: {hoodie['name']} — ${hoodie['price_at_qty']}/ea at qty 50")

    # 2. Generate a mockup
    print("🎨 Generating mockup...")
    resp = requests.post(f"{BASE}/mockups/generate", json={
        "product_id": hoodie["id"],
        "color": "Black",
        "artwork_url": "https://example.com/your-logo.png",
        "decoration_method": "print",
        "decoration_location": "full_front",
        "mode": "ai",
    }, headers=HEADERS)
    mockup = resp.json()
    print(f"   Mockup: {mockup['mockup_url']}")

    # 3. Place the order (one call)
    print("📦 Placing order...")
    resp = requests.post(f"{BASE}/orders/quick", json={
        "product_id": hoodie["id"],
        "qty": 50,
        "color": "Black",
        "sizes": "auto",
        "decoration_method": "print",
        "artwork_url": "https://example.com/your-logo.png",
        "shipping": {
            "name": "Jane Smith",
            "company": "Acme Corp",
            "address_1": "123 Main St",
            "city": "Denver",
            "state": "CO",
            "zip": "80202",
        },
        "require_approval": True,
    }, headers=HEADERS)
    order = resp.json()
    print(f"   Order: {order['id']} — ${order['total']}")
    if "approval_url" in order:
        print(f"   ✋ Approval needed: {order['approval_url']}")

    print("\n✅ Done!")


if __name__ == "__main__":
    main()
