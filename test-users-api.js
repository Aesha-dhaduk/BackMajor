// Quick test to verify users API
const axios = require('axios');

async function testUsersAPI() {
  console.log('🔍 Testing Users API for Dashboard...\n');
  
  try {
    // Test the users endpoint
    console.log('1. Testing GET /user endpoint...');
    const response = await axios.get('http://localhost:9090/user');
    
    console.log('✅ API Response Status:', response.status);
    console.log('✅ API Response Data:', JSON.stringify(response.data, null, 2));
    
    if (response.data.success && response.data.users) {
      console.log(`\n✅ Found ${response.data.users.length} users in database`);
      
      if (response.data.users.length > 0) {
        console.log('\n📋 First User Details:');
        console.log('   Name:', response.data.users[0].firstName + ' ' + response.data.users[0].lastName);
        console.log('   Email:', response.data.users[0].email);
        console.log('   Address:', response.data.users[0].address);
        console.log('   City:', response.data.users[0].city);
        console.log('   Country:', response.data.users[0].country);
        console.log('   Created:', response.data.users[0].createdAt);
        
        console.log('\n🎯 Dashboard should show these users!');
        console.log('   If not showing, check browser console for API call details.');
      } else {
        console.log('\n❌ No users found in database');
        console.log('   Please register a user through the frontend first.');
      }
    } else {
      console.log('\n❌ Unexpected API response format');
      console.log('   Expected: { success: true, users: [...] }');
      console.log('   Got:', response.data);
    }
    
  } catch (error) {
    console.error('❌ API Error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n🔧 Solution: Start the backend server');
      console.log('   cd "c:\\WEBSITE\\Alexa Major\\Alexaback"');
      console.log('   node index.js');
    } else if (error.response) {
      console.log('\n🔧 Server Response Error:');
      console.log('   Status:', error.response.status);
      console.log('   Data:', error.response.data);
    }
  }
  
  console.log('\n📊 Next Steps:');
  console.log('1. Run this test to verify API works');
  console.log('2. Check browser console for dashboard API calls');
  console.log('3. Verify frontend is making correct API requests');
  console.log('4. Check if users appear in RegisteredUsers page');
}

testUsersAPI();
