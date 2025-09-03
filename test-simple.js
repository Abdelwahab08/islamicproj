const http = require('http');

function testServer() {
  console.log('🧪 Testing server accessibility...');
  
  const options = {
    hostname: 'localhost',
    port: 3006,
    path: '/',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    console.log('✅ Server is accessible!');
    console.log('Status:', res.statusCode);
    console.log('Headers:', res.headers);
  });

  req.on('error', (e) => {
    console.log('❌ Server not accessible:', e.message);
  });

  req.setTimeout(5000, () => {
    console.log('❌ Request timed out');
    req.destroy();
  });

  req.end();
}

testServer();
