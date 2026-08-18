const http = require('http');

const data = JSON.stringify({
  name: 'Test User',
  email: 'testreg@example.com',
  phone: '9876543210',
  age: 25,
  gender: 'Male',
  password: 'password123',
  language: 'Telugu'
});

const options = {
  hostname: 'localhost',
  port: 8000,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Body:', body);
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.write(data);
req.end();
