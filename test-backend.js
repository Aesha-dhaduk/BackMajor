// Test script to verify backend setup
const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔍 Testing Backend Setup...\n');

// Test 1: Check MongoDB connection
console.log('1. Testing MongoDB connection...');
mongoose.connect(process.env.DB_CONNECTION_STRING)
  .then(() => {
    console.log('✅ MongoDB connection: SUCCESS');
    
    // Test 2: Check environment variables
    console.log('\n2. Checking environment variables:');
    console.log('   PORT:', process.env.PORT || 'Not set');
    console.log('   DB_CONNECTION_STRING:', process.env.DB_CONNECTION_STRING ? 'Set' : 'Not set');
    console.log('   JWT_SECRET:', process.env.JWT_SECRET ? 'Set' : 'Not set');
    
    // Test 3: Try to create a test user
    console.log('\n3. Testing user creation...');
    const User = require('./Model/User');
    
    const testUser = {
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: 'test123456',
      address: 'Test Address',
      city: 'Test City',
      postCode: '12345',
      country: 'Test Country',
      regionState: 'Test State'
    };
    
    User.create(testUser)
      .then(user => {
        console.log('✅ Test user created successfully');
        console.log('   User ID:', user._id);
        
        // Clean up test user
        User.findByIdAndDelete(user._id)
          .then(() => {
            console.log('✅ Test user cleaned up');
            console.log('\n🚀 Backend is ready to use!');
            console.log('\n📋 Next steps:');
            console.log('   1. Keep this terminal open');
            console.log('   2. Open another terminal');
            console.log('   3. Navigate to frontend folder');
            console.log('   4. Run: npm start');
            console.log('   5. Test registration at: http://localhost:3000/reg');
            console.log('   6. Test login at: http://localhost:3000/log');
            
            process.exit(0);
          })
          .catch(err => {
            console.error('❌ Error cleaning up test user:', err);
          });
      })
      .catch(err => {
        console.error('❌ Error creating test user:', err);
        console.log('\n❌ Backend setup has issues. Check:');
        console.log('   - MongoDB connection string in .env');
        console.log('   - MongoDB is running');
        console.log('   - All required packages installed');
      });
  })
  .catch(err => {
    console.error('❌ MongoDB connection FAILED:', err.message);
    console.log('\n❌ Fix MongoDB connection first:');
    console.log('   1. Check MongoDB is running');
    console.log('   2. Verify connection string in .env');
    console.log('   3. Check network connectivity');
  });
