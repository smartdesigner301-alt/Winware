import fs from 'fs';
import path from 'path';

const dir = path.join(process.cwd(), 'public', 'Cources');

// Map of old (space-containing) filenames -> new clean filenames
const renameMap = {
  'digital marketing.webp': 'new-digital-marketing.webp',
  'e commerce.webp': 'new-e-commerce.webp',
  'youtube automation.webp': 'new-youtube-automation.webp',
  'speoken english 1.webp': 'new-spoken-english.webp',
  'Full Stack Web.webp': 'new-full-stack-web.webp',
  'graphic designer.webp': 'new-graphic-designing.webp',
  'AI Automation .webp': 'new-ai-automation.webp',
  'cloud computing.webp': 'new-cloud-computing.webp',
  'cyber security.webp': 'new-cyber-security.webp',
  'Crypto Spot Trading.webp': 'new-crypto-spot-trading.webp',
  'python programming.webp': 'new-python-programming.webp',
  'coding master.webp': 'new-coding-master.webp',
  'APP DEVOLPMENT.webp': 'new-app-development.webp',
  'Advanced VIDEO.webp': 'new-advance-video-editing.webp',
  'computerized accounting.webp': 'new-computerised-accounting.webp',
};

for (const [oldName, newName] of Object.entries(renameMap)) {
  const oldPath = path.join(dir, oldName);
  const newPath = path.join(dir, newName);
  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath);
    console.log(`✓ Renamed: "${oldName}" -> "${newName}"`);
  } else {
    console.log(`✗ Not found: "${oldName}"`);
  }
}

console.log('\nDone!');
