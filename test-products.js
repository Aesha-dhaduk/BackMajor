// Test Product API
const axios = require('axios');

async function testProductAPI() {
  console.log('🔍 Testing Product API...\n');
  
  try {
    // Test if backend is running
    console.log('1. Testing backend connection...');
    const response = await axios.get('http://localhost:9090/products');
    console.log('✅ Backend is running!');
    console.log('✅ Products endpoint is working!');
    console.log('Response:', response.data);
    
    // Test adding a product (without image for testing)
    console.log('\n2. Testing product creation...');
    
    // Create a simple test product
    const testProduct = {
      title: 'Test Product',
      description: 'This is a test product',
      price: 9.99
    };
    
    try {
      const createResponse = await axios.post('http://localhost:9090/products/add', testProduct);
      console.log('✅ Product creation endpoint is working!');
      console.log('Created product:', createResponse.data);
    } catch (error) {
      if (error.response?.status === 400 && error.response?.data?.message?.includes('Image')) {
        console.log('✅ Product creation endpoint is working but requires image (this is expected)');
      } else {
        console.log('❌ Product creation error:', error.response?.data || error.message);
      }
    }
    
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Backend is not running!');
      console.log('🔧 Solution: Start the backend server');
      console.log('   cd "c:\\WEBSITE\\Alexa Major\\Alexaback"');
      console.log('   node index.js');
    } else {
      console.log('❌ API Error:', error.response?.data || error.message);
    }
  }
  
  console.log('\n📋 Next Steps:');
  console.log('1. Make sure backend is running');
  console.log('2. Test adding a product through the admin panel');
  console.log('3. Check if products appear in admin product list');
  console.log('4. Check if products appear on user side at /products');
}

testProductAPI();
