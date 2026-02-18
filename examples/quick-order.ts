/**
 * 4Merch Quick Order Example
 * 
 * Search for products, generate a mockup, and place an order.
 * Run: npx tsx examples/quick-order.ts
 */

const API_KEY = process.env.FOURMERCH_API_KEY || '4m_test_sk_xxx';
const BASE = 'https://4merch.ai/api/v1';

const headers = {
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

async function main() {
  // 1. Search for products
  console.log('🔍 Searching for black hoodies...');
  const searchRes = await fetch(`${BASE}/products/search?q=black+heavyweight+hoodie&qty=50`, { headers });
  const { products } = await searchRes.json();
  const hoodie = products[0];
  console.log(`   Found: ${hoodie.name} — $${hoodie.price_at_qty}/ea at qty 50`);

  // 2. Generate a mockup
  console.log('🎨 Generating mockup...');
  const mockupRes = await fetch(`${BASE}/mockups/generate`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      product_id: hoodie.id,
      color: 'Black',
      artwork_url: 'https://example.com/your-logo.png',
      decoration_method: 'print',
      decoration_location: 'full_front',
      mode: 'ai',
    }),
  });
  const mockup = await mockupRes.json();
  console.log(`   Mockup: ${mockup.mockup_url}`);

  // 3. Get a quote
  console.log('💰 Getting quote...');
  const quoteRes = await fetch(`${BASE}/quotes`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      product_id: hoodie.id,
      color: 'Black',
      artwork_url: 'https://example.com/your-logo.png',
      decoration_method: 'print',
      qty: 50,
    }),
  });
  const quote = await quoteRes.json();
  console.log(`   Quote: ${quote.id} — $${quote.line_items.total_estimate} total ($${quote.unit_cost_all_in}/ea)`);

  // 4. Place the order
  console.log('📦 Placing order...');
  const orderRes = await fetch(`${BASE}/orders/quick`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      product_id: hoodie.id,
      qty: 50,
      color: 'Black',
      sizes: 'auto', // Bell curve distribution
      decoration_method: 'print',
      artwork_url: 'https://example.com/your-logo.png',
      shipping: {
        name: 'Jane Smith',
        company: 'Acme Corp',
        address_1: '123 Main St',
        city: 'Denver',
        state: 'CO',
        zip: '80202',
      },
      require_approval: true, // Human approves before fulfillment
    }),
  });
  const order = await orderRes.json();
  console.log(`   Order: ${order.id} — $${order.total}`);
  if (order.approval_url) {
    console.log(`   ✋ Approval needed: ${order.approval_url}`);
  }

  // 5. Generate payment link
  console.log('💳 Generating payment link...');
  const checkoutRes = await fetch(`${BASE}/orders/${order.id}/checkout`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ customer_email: 'jane@acme.com' }),
  });
  const checkout = await checkoutRes.json();
  console.log(`   Pay here: ${checkout.checkout_url}`);

  console.log('\n✅ Done! Order placed and payment link generated.');
}

main().catch(console.error);
