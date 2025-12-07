// Debug script to test backend connectivity
const testBackend = async () => {
  const baseURL = 'http://localhost:8080';
  
  console.log('🔍 Testing backend connectivity...');
  
  try {
    // Test basic connectivity
    const response = await fetch(`${baseURL}/api/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        mobile: '1234567890',
        password: 'Test@123'
      })
    });
    
    console.log('✅ Backend is reachable');
    console.log('Status:', response.status);
    
    const data = await response.text();
    console.log('Response:', data);
    
  } catch (error) {
    console.error('❌ Backend connection failed:', error.message);
    console.log('\n🔧 Troubleshooting steps:');
    console.log('1. Make sure MySQL is running on localhost:3306');
    console.log('2. Check if database "rto" exists');
    console.log('3. Verify MySQL credentials (root/cdac)');
    console.log('4. Start the Spring Boot backend server');
    console.log('5. Check if port 8080 is available');
  }
};

testBackend();