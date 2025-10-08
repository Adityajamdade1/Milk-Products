const fs = require('fs');
const path = require('path');

// Script to copy images from original template to React app
const sourceDir = path.join(__dirname, '..', 'dairy-website-template', 'img');
const targetDir = path.join(__dirname, 'public', 'images');

// Create target directory if it doesn't exist
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Create a simple placeholder image info file
function createPlaceholderInfo() {
  const placeholderInfo = `# Image Placeholder Information

This directory should contain the following images for the dairy website:

## Required Images:
- carousel-1.jpg, carousel-2.jpg (Hero carousel backgrounds)
- service-1.jpg, service-2.jpg, service-3.jpg (Service images)
- product-1.jpg to product-4.jpg (Product images)
- team-1.jpg to team-3.jpg (Team member photos)
- testimonial-1.jpg to testimonial-4.jpg (Customer photos)
- gallery-1.jpg to gallery-8.jpg (Gallery images)
- banner-1.jpg, banner-2.jpg (Banner images)
- Various icon images (.png files)

## Note:
The application will work without these images, using gradient backgrounds as fallbacks.
To add images, simply copy them to this directory with the correct names.
`;

  fs.writeFileSync(path.join(targetDir, 'README.md'), placeholderInfo);
}

// Function to copy files
function copyFiles() {
  try {
    // Always create the images directory and info file
    createPlaceholderInfo();
    
    if (fs.existsSync(sourceDir)) {
      const files = fs.readdirSync(sourceDir);
      let copiedCount = 0;
      
      files.forEach(file => {
        const sourcePath = path.join(sourceDir, file);
        const targetPath = path.join(targetDir, file);
        
        if (fs.statSync(sourcePath).isFile()) {
          fs.copyFileSync(sourcePath, targetPath);
          console.log(`✅ Copied: ${file}`);
          copiedCount++;
        }
      });
      
      console.log(`\n🎉 Successfully copied ${copiedCount} images!`);
      console.log(`📁 Images location: ${targetDir}`);
    } else {
      console.log('⚠️  Source directory not found:', sourceDir);
      console.log('📝 Created placeholder directory with instructions.');
      console.log('💡 The app will work with gradient backgrounds as fallbacks.');
    }
    
    console.log('\n🚀 Ready to start the application!');
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('📝 Created placeholder directory anyway.');
  }
}

// Run the copy function
copyFiles();
