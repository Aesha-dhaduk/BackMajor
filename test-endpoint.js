// Test the products/add endpoint
const fetch = require('node-fetch');

async function testProductEndpoint() {
  console.log('🔍 Testing /products/add endpoint...\n');
  
  try {
    // Test if the endpoint exists
    const response = await fetch('http://localhost:9090/products/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'Test Product',
        description: 'Test Description',
        price: 10.99
      })
    });
    
    console.log('✅ Endpoint is accessible!');
    console.log('Status:', response.status);
    console.log('Response:', await response.text());
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('🔧 Backend is not running on port 9090');
    } else if (error.message.includes('404')) {
      console.log('🔧 Endpoint /products/add not found');
    }
  }
}

testProductEndpoint();
