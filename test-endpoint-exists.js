// Test if the products/add endpoint exists
const http = require('http');

const options = {
  hostname: 'localhost',
  port: 9090,
  path: '/products/add',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  }
};

const req = http.request(options, (res) => {
  console.log(`✅ Status: ${res.statusCode}`);
  
  if (res.statusCode === 404) {
    console.log('❌ Endpoint /products/add not found!');
    console.log('🔧 Checking if routes are properly configured...');
  } else if (res.statusCode === 500) {
    console.log('✅ Endpoint found but server error occurred');
  } else {
    console.log('✅ Endpoint is accessible');
  }
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('📦 Response:', data);
  });
});

req.on('error', (err) => {
  console.error('❌ Error:', err.message);
  if (err.code === 'ECONNREFUSED') {
    console.log('🔧 Backend is not running on port 9090');
  }
});

// Send empty request to test endpoint
req.end();
