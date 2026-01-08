// Direct API test for dashboard users
const axios = require('axios');

async function directTest() {
  console.log('🔍 Direct API Test for Dashboard Users\n');
  
  try {
    console.log('1. Testing direct API call to /user...');
    const response = await axios.get('http://localhost:9090/user');
    
    console.log('✅ Response Status:', response.status);
    console.log('✅ Response Data:', JSON.stringify(response.data, null, 2));
    
    if (response.data.success && response.data.users && response.data.users.length > 0) {
      console.log(`\n🎉 SUCCESS! Found ${response.data.users.length} users`);
      console.log('\n📋 User Details:');
      response.data.users.forEach((user, index) => {
        console.log(`   User ${index + 1}:`);
        console.log(`     Name: ${user.firstName} ${user.lastName}`);
        console.log(`     Email: ${user.email}`);
        console.log(`     Address: ${user.address}`);
        console.log(`     City: ${user.city}`);
        console.log(`     Country: ${user.country}`);
        console.log(`     Created: ${user.createdAt}`);
        console.log('');
      });
      
      console.log('🚀 Dashboard should show these users!');
      console.log('   If not showing, the issue is in the frontend API service.');
      console.log('   Check browser console for detailed error messages.');
      
    } else {
      console.log('\n❌ No users found or invalid response format');
      console.log('   Response:', response.data);
      console.log('\n🔧 Possible solutions:');
      console.log('   1. Register a user through the frontend first');
      console.log('   2. Check MongoDB connection');
      console.log('   3. Verify backend is running on port 9090');
    }
    
  } catch (error) {
    console.error('❌ Direct API Test Failed:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n🔧 BACKEND NOT RUNNING');
      console.log('   Solution: Start the backend server');
      console.log('   cd "c:\\WEBSITE\\Alexa Major\\Alexaback"');
      console.log('   node index.js');
    } else if (error.response) {
      console.log('\n🔧 SERVER ERROR');
      console.log('   Status:', error.response.status);
      console.log('   Data:', error.response.data);
      
      if (error.response.status === 401) {
        console.log('   This might be an authentication issue');
      } else if (error.response.status === 404) {
        console.log('   Endpoint not found - check backend routes');
      }
    }
  }
}

directTest();
