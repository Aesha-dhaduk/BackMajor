// Test script to check backend API and database
const axios = require('axios');

async function testBackendAPI() {
  console.log('🔍 Testing Backend API...\n');

  try {
    // Test 1: Check if backend is running
    console.log('1. Testing backend connection...');
    const response = await axios.get('http://localhost:9090/user');
    console.log('✅ Backend is running');
    console.log('Response:', response.data);
    
    // Test 2: Check if users exist
    if (response.data.users && response.data.users.length > 0) {
      console.log(`\n✅ Found ${response.data.users.length} users in database`);
      console.log('First user:', response.data.users[0]);
    } else {
      console.log('\n❌ No users found in database');
      console.log('This means:');
      console.log('  - No users have been registered yet');
      console.log('  - Or users are in a different collection');
      console.log('  - Or database connection issue');
    }

  } catch (error) {
    console.error('❌ Backend API Error:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('🔧 Solution: Start the backend server');
      console.log('   cd "c:\\WEBSITE\\Alexa Major\\Alexaback"');
      console.log('   node index.js');
    } else if (error.response) {
      console.log('Server responded with:', error.response.status, error.response.data);
    }
  }

  try {
    // Test 3: Create a test user
    console.log('\n2. Creating a test user...');
    const testUser = {
      firstName: 'Test',
      lastName: 'User',
      email: 'testuser@example.com',
      password: '123456',
      address: '123 Test Street',
      city: 'Test City',
      postCode: '12345',
      country: 'Test Country',
      regionState: 'Test State'
    };

    const createResponse = await axios.post('http://localhost:9090/user/register', testUser);
    console.log('✅ Test user created successfully');
    console.log('User ID:', createResponse.data.user._id);

    // Test 4: Check if user appears in list
    console.log('\n3. Checking if user appears in list...');
    const listResponse = await axios.get('http://localhost:9090/user');
    const foundUser = listResponse.data.users.find(u => u.email === 'testuser@example.com');
    
    if (foundUser) {
      console.log('✅ Test user found in list!');
      console.log('User details:', foundUser);
    } else {
      console.log('❌ Test user not found in list');
    }

  } catch (error) {
    console.error('❌ Error creating test user:', error.response?.data || error.message);
  }

  console.log('\n🎯 Next Steps:');
  console.log('1. If backend is not running: Start it with "node index.js"');
  console.log('2. If no users found: Register a user through the frontend');
  console.log('3. Check browser console for API call details');
  console.log('4. Verify MongoDB connection in backend');
}

testBackendAPI();
