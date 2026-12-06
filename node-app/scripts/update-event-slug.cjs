const https = require('https');

// Update event 11 slug via API
const EVENT_ID = 11;
const SLUG = 'afterdarkhouseparty';

function makeRequest(method, path, data, token) {
  return new Promise((resolve, reject) => {
    const postData = data ? JSON.stringify(data) : null;
    
    const options = {
      hostname: 'api.twodawn.com.ng',
      port: 443,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    if (postData) {
      options.headers['Content-Length'] = Buffer.byteLength(postData);
    }

    const req = https.request(options, (res) => {
      let body = '';
      
      res.on('data', (chunk) => {
        body += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve({ statusCode: res.statusCode, data: response });
        } catch (e) {
          resolve({ statusCode: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (postData) {
      req.write(postData);
    }
    req.end();
  });
}

async function updateEventSlug() {
  try {
    console.log('🔍 Updating event 11 slug to:', SLUG);
    console.log('⚠️  This requires authentication token');
    console.log('💡 Please provide your auth token or update via organizer dashboard');
    
    // For now, let's just inform the user
    console.log('\n❌ Database credentials expired');
    console.log('💡 Please update the slug via the organizer dashboard:');
    console.log('   1. Go to https://twodawn.com.ng/organizer/events/11/edit');
    console.log('   2. Enable "Use custom URL slug"');
    console.log('   3. Set custom slug to: afterdarkhouseparty');
    console.log('   4. Save the event');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

updateEventSlug();
