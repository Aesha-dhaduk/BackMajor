// Test the add product endpoint
const FormData = require('form-data');
const http = require('http');

// Create test data
const form = new FormData();
form.append('title', 'Test Product from API');
form.append('description', 'This is a test product created via API');
form.append('price', '99.99');

// Create a simple test image buffer
const testImageBuffer = Buffer.from('fake-image-data-for-testing');
form.append('image', testImageBuffer, {
  filename: 'test.jpg',
  contentType: 'image/jpeg'
});

const options = {
  hostname: 'localhost',
  port: 9090,
  path: '/products/add',
  method: 'POST',
  headers: form.getHeaders()
};

const req = http.request(options, (res) => {
  console.log(`✅ Add Product Status: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('📦 Response Body:', data);
    
    try {
      const response = JSON.parse(data);
      if (response.success) {
        console.log('🎉 Product added successfully!');
        console.log('🆔 Product ID:', response.data._id);
      } else {
        console.log('❌ Product addition failed:', response.message);
      }
    } catch (err) {
      console.log('📊 Raw response:', data);
    }
  });
});

req.on('error', (err) => {
  console.error('❌ Error:', err.message);
});

form.pipe(req);
