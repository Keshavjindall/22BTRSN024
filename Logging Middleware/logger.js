const axios = require('axios');

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMmJ0cnNuMDI0QGphaW51bml2ZXJzaXR5LmFjLmluIiwiZXhwIjoxNzU4MTc3NzU3LCJpYXQiOjE3NTgxNzY4NTcsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI5MmNmZWQxNS1hYzhkLTQ1ZjctOGJhYi1iM2YxODU5OThmNmMiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJrZXNoYXYgamluZGFsIiwic3ViIjoiNmUzNTViZTItODVhYy00NjJjLTk3MTEtYzZmNjJiZGVlNDQ2In0sImVtYWlsIjoiMjJidHJzbjAyNEBqYWludW5pdmVyc2l0eS5hYy5pbiIsIm5hbWUiOiJrZXNoYXYgamluZGFsIiwicm9sbE5vIjoiMjJidHJzbjAyNCIsImFjY2Vzc0NvZGUiOiJUS2ZDV1oiLCJjbGllbnRJRCI6IjZlMzU1YmUyLTg1YWMtNDYyYy05NzExLWM2ZjYyYmRlZTQ0NiIsImNsaWVudFNlY3JldCI6IlFxZnBuUUpxUHZhUmpOV1YifQ.8b0l28IORwEf4mbV6A8cw67Jy4JJHOtm8KWNt50oARU";

const LOG_API_URL = 'http://20.244.56.144/evaluation-service/logs';

async function Log(stack, level, pkg, message) {
  try {
    await axios.post(
      LOG_API_URL,
      { stack, level, package: pkg, message },
      {
        headers: {
          'Authorization': `Bearer ${ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );
    console.log(`Log Sent: [${level.toUpperCase()}] ${message}`);
  } catch (error) {
    console.error('Failed to send log:', error.response ? error.response.data : error.message);
  }
}

module.exports = { Log };