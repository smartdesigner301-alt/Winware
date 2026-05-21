import fs from 'fs';
import path from 'path';

const srcDir = path.join(process.cwd(), 'Courses Thumbnails');
const destDir = path.join(process.cwd(), 'public', 'Courses_Thumbnails');

// Ensure destination dir exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Copy all files to public directory so we can view them
const files = fs.readdirSync(srcDir);
files.forEach(file => {
  fs.copyFileSync(path.join(srcDir, file), path.join(destDir, file));
});

// Generate HTML file to view them
let htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Course Thumbnails Viewer</title>
  <style>
    body { font-family: sans-serif; background: #111; color: #fff; padding: 20px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
    .card { background: #222; border: 1px solid #444; border-radius: 8px; padding: 10px; text-align: center; }
    img { max-width: 100%; height: auto; border-radius: 4px; }
    .filename { margin-top: 10px; font-size: 12px; word-break: break-all; color: #aaa; }
  </style>
</head>
<body>
  <h1>Winware Courses Thumbnails Viewer</h1>
  <div class="grid">
`;

files.forEach(file => {
  htmlContent += `
    <div class="card">
      <img src="/Courses_Thumbnails/${encodeURIComponent(file)}" />
      <div class="filename">${file}</div>
    </div>
  `;
});

htmlContent += `
  </div>
</body>
</html>
`;

fs.writeFileSync(path.join(process.cwd(), 'public', 'view_thumbnails.html'), htmlContent);
console.log('HTML viewer generated at public/view_thumbnails.html');
