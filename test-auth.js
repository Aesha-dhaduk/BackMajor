// Test Registration and Login API
const fetch = require('node-fetch');

async function testAuthAPI() {
  console.log('🔍 Testing Registration and Login API...\n');
  
  // Test Registration
  console.log('1. Testing Registration...');
  try {
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: 'password123',
      address: '123 Test St',
      city: 'Test City',
      postCode: '12345',
      country: 'Test Country',
      regionState: 'Test State',
      isAdmin: false
    };
    
    const regResponse = await fetch('http://localhost:9090/user/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    
    console.log('✅ Registration Response:', regResponse.status);
    const regData = await regResponse.json();
    console.log('Registration Data:', regData);
    
    if (regData.success) {
      console.log('✅ Registration successful!');
      
      // Test Login
      console.log('\n2. Testing Login...');
      try {
        const loginResponse = await fetch('http://localhost:9090/user/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: 'test@example.com',
            password: 'password123'
            // kkkk
          })
        });
        
        console.log('✅ Login Response:', loginResponse.status);
        const loginData = await loginResponse.json();
        console.log('Login Data:', loginData);
        
        if (loginData.success) {
          console.log('✅ Login successful!');
          console.log('🔑 Token:', loginData.token ? 'Received' : 'Not received');
        } else {
          console.log('❌ Login failed:', loginData.message);
        }
        
      } catch (loginError) {
        console.error('❌ Login Error:', loginError.message);
      }
      
    } else {
      console.log('❌ Registration failed:', regData.message);
    }
    
  } catch (regError) {
    console.error('❌ Registration Error:', regError.message);
    
    if (regError.message.includes('ECONNREFUSED')) {
      console.log('🔧 Backend is not running on port 9090');
      console.log('   Solution: cd "c:\\WEBSITE\\Alexa Major\\Alexaback" && node index.js');
    }
  }
}

testAuthAPI();
