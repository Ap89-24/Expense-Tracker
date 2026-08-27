const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'images');

if (!fs.existsSync(imagesDir)){
    fs.mkdirSync(imagesDir, { recursive: true });
}

const sources = [
  {
    src: 'C:\\Users\\aman0\\.gemini\\antigravity-ide\\brain\\d4d05652-ab8e-4c3c-9e02-1dfae71c294f\\dashboard_mockup_1787862061398.png',
    dest: path.join(imagesDir, 'dashboard_mockup.png')
  },
  {
    src: 'C:\\Users\\aman0\\.gemini\\antigravity-ide\\brain\\d4d05652-ab8e-4c3c-9e02-1dfae71c294f\\login_page_mockup_1787862078967.png',
    dest: path.join(imagesDir, 'login_page_mockup.png')
  }
];

sources.forEach(item => {
  if (fs.existsSync(item.src)) {
    fs.copyFileSync(item.src, item.dest);
    console.log(`Successfully copied ${path.basename(item.src)} to ${item.dest}`);
  } else {
    console.error(`Source file not found: ${item.src}`);
  }
});
