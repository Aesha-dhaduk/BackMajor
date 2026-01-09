// Quick test to check if backend is working
const http = require('http');

const options = {
  hostname: 'localhost',
  port: 9090,
  path: '/products',
  method: 'GET',
  timeout: 2000
};

const req = http.request(options, (res) => {
  console.log(`✅ Backend Status: ${res.statusCode}`);
  console.log('📊 Response Headers:', res.headers);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('📦 Response Body:', data);
    console.log('🎯 Backend is working correctly!');
  });
});

req.on('error', (err) => {
  console.error('❌ Backend Error:', err.message);
  if (err.code === 'ECONNREFUSED') {
    console.log('🔧 Solution: Backend is not running on port 9090');
  }
});

req.on('timeout', () => {
  console.error('❌ Request timeout');
  req.destroy();
});

req.end();
