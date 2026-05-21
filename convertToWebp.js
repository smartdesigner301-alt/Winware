import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const directoryPath = path.join(process.cwd(), 'public');

async function processDirectory(dirPath) {
    const files = fs.readdirSync(dirPath);

    for (const file of files) {
        const fullPath = path.join(dirPath, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            await processDirectory(fullPath);
        } else if (file.match(/\.(png|jpg|jpeg|jfif)$/i)) {
            const ext = path.extname(file);
            const baseName = path.basename(file, ext);
            const webpPath = path.join(dirPath, `${baseName}.webp`);

            try {
                await sharp(fullPath)
                    .webp({ quality: 80 })
                    .toFile(webpPath);
                
                // Delete original file
                fs.unlinkSync(fullPath);
                console.log(`Converted and removed: ${file}`);
            } catch (error) {
                console.error(`Error processing ${file}:`, error);
            }
        }
    }
}

processDirectory(directoryPath).then(() => {
    console.log('Conversion to webp complete.');
});

