// Simple test to check if backend is responding
const http = require('http');

const options = {
  hostname: 'localhost',
  port: 9090,
  path: '/products',
  method: 'GET',
  timeout: 2000
};

const req = http.request(options, (res) => {
  console.log(`✅ Backend is responding! Status: ${res.statusCode}`);
  console.log('Headers:', res.headers);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response body:', data);
  });
});

req.on('error', (err) => {
  console.error('❌ Backend connection failed:', err.message);
  console.log('🔧 Make sure backend is running on port 9090');
});

req.on('timeout', () => {
  console.error('❌ Request timeout - Backend not responding');
  req.destroy();
});

req.end();
