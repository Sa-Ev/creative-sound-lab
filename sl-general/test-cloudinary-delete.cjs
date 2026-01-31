/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable no-undef */
require('dotenv').config();
const cloudinary = require('cloudinary').v2;

console.log('Starting script...');
console.log('');

// Check if .env is loaded
if (!process.env.CLOUDINARY_CLOUD_NAME) {
  console.error(' ERROR: CLOUDINARY_CLOUD_NAME is not set in .env file');
  process.exit(1);
}

if (!process.env.CLOUDINARY_API_KEY) {
  console.error(' ERROR: CLOUDINARY_API_KEY is not set in .env file');
  process.exit(1);
}

if (!process.env.CLOUDINARY_API_SECRET) {
  console.error(' ERROR: CLOUDINARY_API_SECRET is not set in .env file');
  process.exit(1);
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

//  Test with real publicId:
// URL: https://res.cloudinary.com/dkc7jezlc/image/upload/v1766150533/artists/etbl61i5oi8c63erohb0.webp
// Public ID: artists/etbl61i5oi8c63erohb0
const publicId = 'artists/etbl61i5oi8c63erohb0';

console.log('═══════════════════════════════════════════');
console.log(' Testing Cloudinary Image Deletion');
console.log('═══════════════════════════════════════════');
console.log('Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME);
console.log('Public ID:', publicId);
console.log('═══════════════════════════════════════════');
console.log('');
console.log('Calling Cloudinary API...');
console.log('');

// Main function with async/await
async function testDelete() {
  try {
    console.log('Sending delete request...');
    const result = await cloudinary.uploader.destroy(publicId);
    
    console.log('');
    console.log(' Result from Cloudinary:');
    console.log(JSON.stringify(result, null, 2));
    console.log('');
    
    if (result.result === 'ok') {
      console.log(' SUCCESS! Image was deleted from Cloudinary');
      console.log('');
      console.log(' Try accessing the URL now - it should show 404');
    } else if (result.result === 'not found') {
      console.log('  NOT FOUND! Image was already deleted or does not exist');
      console.log('');
      console.log('Possible reasons:');
      console.log('  1. Image was already deleted');
      console.log('  2. Wrong public_id');
      console.log('  3. Image is in a different folder');
    } else {
      console.log(' UNEXPECTED RESULT:', result.result);
      console.log('');
      console.log('This might indicate an API issue');
    }
    
    return result;
  } catch (err) {
    console.error('');
    console.error(' ERROR occurred:');
    console.error('');
    console.error('Error message:', err.message);
    console.error('');
    
    if (err.http_code) {
      console.error('HTTP Code:', err.http_code);
    }
    
    console.error('');
    console.error('Possible reasons:');
    console.error('  1. Invalid Cloudinary credentials in .env');
    console.error('  2. Network issues');
    console.error('  3. API Key does not have delete permissions');
    console.error('  4. Wrong cloud_name');
    console.error('');
    console.error('Your configuration:');
    console.error('  CLOUDINARY_CLOUD_NAME=', process.env.CLOUDINARY_CLOUD_NAME);
    console.error('  CLOUDINARY_API_KEY=', '***' + process.env.CLOUDINARY_API_KEY.slice(-4));
    console.error('  CLOUDINARY_API_SECRET=', process.env.CLOUDINARY_API_SECRET ? 'SET' : 'NOT SET');
    
    throw err;
  }
}

// Run the test
testDelete()
  .then(() => {
    console.log('');
    console.log('Test completed!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('');
    console.error('Test failed with error:', err.message);
    process.exit(1);
  });
