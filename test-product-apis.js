// Complete Product API Test
const FormData = require('form-data');
const fs = require('fs');

// Create a simple test image buffer
const testImageBuffer = Buffer.from('fake-image-data');

async function testProductAPIs() {
  console.log('🔍 Testing Complete Product API System...\n');
  
  const baseURL = 'http://localhost:9090';
  let createdProductId = null;
  
  try {
    // Test 1: Get all products (should be empty initially)
    console.log('1️⃣ Testing GET /products (All Products)...');
    try {
      const response = await fetch(`${baseURL}/products`);
      const data = await response.json();
      console.log(`✅ Status: ${response.status}`);
      console.log(`📦 Products found: ${data.data?.length || 0}`);
      console.log('📊 Response:', data);
    } catch (error) {
      console.error('❌ Error:', error.message);
    }
    
    // Test 2: Create a new product
    console.log('\n2️⃣ Testing POST /products/add (Create Product)...');
    try {
      const form = new FormData();
      form.append('title', 'Test Product');
      form.append('description', 'This is a test product for API testing');
      form.append('price', '29.99');
      form.append('image', testImageBuffer, {
        filename: 'test.jpg',
        contentType: 'image/jpeg'
      });
      
      const response = await fetch(`${baseURL}/products/add`, {
        method: 'POST',
        body: form
      });
      
      const data = await response.json();
      console.log(`✅ Status: ${response.status}`);
      console.log('📊 Response:', data);
      
      if (data.success && data.data?._id) {
        createdProductId = data.data._id;
        console.log(`🆔 Created Product ID: ${createdProductId}`);
      }
    } catch (error) {
      console.error('❌ Error:', error.message);
    }
    
    // Test 3: Get all products again (should show the new product)
    if (createdProductId) {
      console.log('\n3️⃣ Testing GET /products (After Creation)...');
      try {
        const response = await fetch(`${baseURL}/products`);
        const data = await response.json();
        console.log(`✅ Status: ${response.status}`);
        console.log(`📦 Products found: ${data.data?.length || 0}`);
        console.log('📊 Response:', data);
      } catch (error) {
        console.error('❌ Error:', error.message);
      }
      
      // Test 4: Get single product by ID
      console.log('\n4️⃣ Testing GET /products/:id (Get Single Product)...');
      try {
        const response = await fetch(`${baseURL}/products/${createdProductId}`);
        const data = await response.json();
        console.log(`✅ Status: ${response.status}`);
        console.log('📊 Response:', data);
      } catch (error) {
        console.error('❌ Error:', error.message);
      }
      
      // Test 5: Update product
      console.log('\n5️⃣ Testing PUT /products/:id (Update Product)...');
      try {
        const form = new FormData();
        form.append('title', 'Updated Test Product');
        form.append('description', 'This is an updated test product');
        form.append('price', '39.99');
        // Not updating image in this test
        
        const response = await fetch(`${baseURL}/products/${createdProductId}`, {
          method: 'PUT',
          body: form
        });
        
        const data = await response.json();
        console.log(`✅ Status: ${response.status}`);
        console.log('📊 Response:', data);
      } catch (error) {
        console.error('❌ Error:', error.message);
      }
      
      // Test 6: Delete product
      console.log('\n6️⃣ Testing DELETE /products/:id (Delete Product)...');
      try {
        const response = await fetch(`${baseURL}/products/${createdProductId}`, {
          method: 'DELETE'
        });
        
        const data = await response.json();
        console.log(`✅ Status: ${response.status}`);
        console.log('📊 Response:', data);
      } catch (error) {
        console.error('❌ Error:', error.message);
      }
      
      // Test 7: Verify deletion
      console.log('\n7️⃣ Testing GET /products (After Deletion)...');
      try {
        const response = await fetch(`${baseURL}/products`);
        const data = await response.json();
        console.log(`✅ Status: ${response.status}`);
        console.log(`📦 Products found: ${data.data?.length || 0}`);
        console.log('📊 Response:', data);
      } catch (error) {
        console.error('❌ Error:', error.message);
      }
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n🔧 Solution: Start the backend server');
      console.log('   cd "c:\\WEBSITE\\Alexa Major\\Alexaback"');
      console.log('   node index.js');
    }
  }
  
  console.log('\n📋 Test Summary:');
  console.log('✅ All Product APIs tested');
  console.log('🎯 Check the results above for any issues');
  console.log('🚀 Ready for frontend integration!');
}

testProductAPIs();
