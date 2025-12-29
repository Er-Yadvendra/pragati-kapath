/**
 * Script to download the Sketchfab mountain bike model
 * Run with: node scripts/download-bicycle-model.js
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const MODEL_ID = '1d9270f82a34460e928709bbf7709d56';
const MODEL_URL = `https://sketchfab.com/api/v3/models/${MODEL_ID}/download`;

async function downloadModel() {
  try {
    console.log('Fetching model download link from Sketchfab API...');
    
    // First, try to get the download URL from Sketchfab API
    const response = await fetch(MODEL_URL);
    const data = await response.json();
    
    if (data.gltf && data.gltf.url) {
      console.log('Found GLTF download URL:', data.gltf.url);
      await downloadFile(data.gltf.url, 'public/models/bicycle.glb');
      console.log('✅ Model downloaded successfully!');
    } else {
      console.log('❌ Could not find direct download URL.');
      console.log('Please download manually from:');
      console.log(`https://sketchfab.com/3d-models/mountain-bike-${MODEL_ID}#download`);
      console.log('And place it at: public/models/bicycle.glb');
    }
  } catch (error) {
    console.error('Error:', error.message);
    console.log('\n📥 Manual Download Instructions:');
    console.log('1. Go to: https://sketchfab.com/3d-models/mountain-bike-1d9270f82a34460e928709bbf7709d56');
    console.log('2. Click "Download 3D Model"');
    console.log('3. Select "glTF Binary (.glb)" format');
    console.log('4. Save as: public/models/bicycle.glb');
  }
}

function downloadFile(url, filePath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filePath);
    https.get(url, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        // Follow redirect
        return downloadFile(response.headers.location, filePath).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filePath, () => {});
      reject(err);
    });
  });
}

// Create directory if it doesn't exist
const modelsDir = path.join(process.cwd(), 'public', 'models');
if (!fs.existsSync(modelsDir)) {
  fs.mkdirSync(modelsDir, { recursive: true });
}

downloadModel();











