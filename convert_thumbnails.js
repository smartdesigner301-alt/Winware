import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const srcDir = path.join(process.cwd(), 'Courses Thumbnails');
const destDir = path.join(process.cwd(), 'public', 'Cources');

// Ensure destination dir exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Mapping of filenames to our standard webp course file names
const mapping = {
  'WhatsApp Image 2026-05-20 at 10.54.55 PM.jpeg': 'app-development.webp',
  'WhatsApp Image 2026-05-20 at 10.54.56 PM (1).jpeg': 'full-stack-web-development.webp',
  'WhatsApp Image 2026-05-20 at 10.54.56 PM.jpeg': 'seo.webp',
  'WhatsApp Image 2026-05-20 at 10.54.57 PM.jpeg': 'advance-graphic-designing.webp',
  'WhatsApp Image 2026-05-20 at 10.54.58 PM.jpeg': 'python-programming.webp',
  'WhatsApp Image 2026-05-20 at 10.54.59 PM (1).jpeg': 'freelancing.webp',
  'WhatsApp Image 2026-05-20 at 10.54.59 PM (2).jpeg': 'cyber-security.webp',
  'WhatsApp Image 2026-05-20 at 10.54.59 PM.jpeg': 'e-commerce-shopify-pak-uae-ksa.webp',
  'WhatsApp Image 2026-05-20 at 10.55.00 PM (1).jpeg': 'computerised-accounting.webp',
  'WhatsApp Image 2026-05-20 at 10.55.00 PM.jpeg': 'digital-marketing.webp',
  'WhatsApp Image 2026-05-20 at 10.55.01 PM (1).jpeg': 'adp-bs-4-years-bs-5th-semester.webp',
  'WhatsApp Image 2026-05-20 at 10.55.01 PM.jpeg': 'crypto-spot-trading.webp',
  'WhatsApp Image 2026-05-20 at 10.55.02 PM (1).jpeg': 'advance-video-editing.webp',
  'WhatsApp Image 2026-05-20 at 10.55.02 PM (2).jpeg': 'ai-automation.webp',
  'WhatsApp Image 2026-05-20 at 10.55.02 PM.jpeg': 'cloud-computing.webp',
  'WhatsApp Image 2026-05-20 at 10.55.03 PM (1).jpeg': 'youtube-automation.webp',
  'WhatsApp Image 2026-05-20 at 10.55.03 PM (2).jpeg': 'spoken-english-ielts-pte.webp',
  'WhatsApp Image 2026-05-20 at 10.55.04 PM (1).jpeg': 'autocad-3d-max-cnc.webp',
  'WhatsApp Image 2026-05-20 at 10.55.05 PM (1).jpeg': 'ebay.webp',
  'WhatsApp Image 2026-05-20 at 10.55.05 PM (2).jpeg': 'c-java-c-javascript.webp',
  'WhatsApp Image 2026-05-20 at 10.55.06 PM.jpeg': 'cca-ms-office.webp'
};

async function convert() {
  for (const [jpegName, webpName] of Object.entries(mapping)) {
    const srcPath = path.join(srcDir, jpegName);
    const destPath = path.join(destDir, webpName);

    if (fs.existsSync(srcPath)) {
      try {
        await sharp(srcPath)
          .webp({ quality: 85 })
          .toFile(destPath);
        console.log(`Converted: ${jpegName} -> ${webpName}`);
      } catch (err) {
        console.error(`Error converting ${jpegName}:`, err);
      }
    } else {
      console.warn(`File not found: ${srcPath}`);
    }
  }
}

convert().then(() => console.log('All image conversions complete.'));
