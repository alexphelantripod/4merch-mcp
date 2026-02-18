# 4Merch MCP Server 🎽

**The merch API for AI agents.** Order branded merchandise programmatically — search products, generate mockups, get quotes, place orders. All in 3 API calls.

MCP native. OpenAI function-calling compatible. Works with Claude, GPT, Gemini, LangChain, CrewAI, and any agent framework.

→ **[4merch.ai/developers](https://4merch.ai/developers)** for full docs

## Quick Start

### Claude Desktop / OpenClaw / Cursor

Add to your MCP config:

```json
{
  "mcpServers": {
    "4merch": {
      "url": "https://4merch.ai/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}
```

Get a free API key at [4merch.ai/developers/dashboard](https://4merch.ai/developers/dashboard).

### REST API

```bash
# Search products
curl "https://4merch.ai/api/v1/products/search?q=hoodies&qty=50" \
  -H "Authorization: Bearer 4m_test_sk_xxx"

# Place an order (one call)
curl -X POST "https://4merch.ai/api/v1/orders/quick" \
  -H "Authorization: Bearer 4m_test_sk_xxx" \
  -H "Content-Type: application/json" \
  -d '{
    "product_id": "SanMar-BC4719",
    "qty": 50,
    "color": "Black",
    "sizes": "auto",
    "decoration_method": "print",
    "artwork_url": "https://example.com/logo.png",
    "shipping": {
      "name": "Jane Smith",
      "address_1": "123 Main St",
      "city": "Denver",
      "state": "CO",
      "zip": "80202"
    }
  }'
```

## Available MCP Tools

| Tool | Description |
|------|-------------|
| `search_products` | Search 160K+ products with natural language or filters |
| `get_product` | Full product details — variants, pricing tiers, decoration options |
| `get_quote` | Itemized price quote for a specific configuration |
| `generate_mockup` | AI-generated product mockup with your artwork |
| `quick_order` | Place a complete order in one call |
| `place_order` | Place order from a quote |
| `order_checkout` | Generate a Stripe payment link |
| `order_status` | Check status, tracking, production timeline |
| `list_orders` | List recent orders |
| `upload_artwork` | Upload artwork by URL with auto-validation |
| `decoration_methods` | List methods: High Quality Print & Embroidery |
| `decoration_recommend` | Smart recommendation for your product type |
| `categories` | Browse product categories |
| `get_mockup` | Retrieve a previously generated mockup |

## The Happy Path

```
1. search_products("black hoodies", qty=50)
2. generate_mockup(product_id, artwork_url, decoration_method="print")
3. quick_order(product_id, qty=50, artwork_url, shipping)
```

That's it. Your agent just ordered 50 custom hoodies.

## Decoration Methods

| Method | Customer-Facing Name | Best For |
|--------|---------------------|----------|
| `print` | High Quality Print | T-shirts, hoodies, totes — we pick the best technique |
| `embroidery` | Embroidery | Polos, hats, jackets — premium stitched look |

Just tell us `"print"` or `"embroidery"` — our production team handles the rest.

## Authentication

All requests require a Bearer token:

```
Authorization: Bearer 4m_live_sk_xxx
```

Key prefixes:
- `4m_live_sk_*` — Production (real orders, real charges)
- `4m_test_sk_*` — Sandbox (no charges, no fulfillment)

## Error Handling

Every error includes an actionable `suggestion` field:

```json
{
  "error": {
    "code": "invalid_qty",
    "message": "Minimum quantity is 24 units.",
    "suggestion": "Increase quantity to at least 24, or use decoration_method='print' which has no minimum for DTF."
  }
}
```

Your agent can read the suggestion and self-correct without human intervention.

## Human-in-the-Loop

Set `require_approval: true` on any order. The API returns an `approval_url` — send it to a human for one-click approval before fulfillment begins.

Perfect for spending controls, brand guidelines review, or "boss needs to sign off."

## Pricing

**Free during beta.** 60 requests/minute. Full catalog access. Test and live keys.

Usage-based pricing coming soon.

## Links

- 🌐 [4merch.ai](https://4merch.ai)
- 📖 [Developer Docs](https://4merch.ai/developers)
- 🔌 [MCP Setup Guide](https://4merch.ai/developers/mcp)
- 🎮 [API Playground](https://4merch.ai/developers/playground)
- 🔑 [Get API Key](https://4merch.ai/developers/dashboard)

## License

MIT
