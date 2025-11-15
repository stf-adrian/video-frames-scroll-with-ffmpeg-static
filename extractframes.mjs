import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import fs from 'fs';
import path from 'path';

const inputVideo = './video.mp4';
const outputDir = './frames';
const framesPerSecond = 5; // Change this value to extract more/fewer frames per second

// Set the path to the static ffmpeg binary
ffmpeg.setFfmpegPath(ffmpegStatic);

// Create frames directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

console.log('🚀 Starting frame extraction...');

ffmpeg(inputVideo)
  .on('start', (commandLine) => {
    console.log('📹 Processing video:', commandLine);
  })
  .on('progress', (progress) => {
    if (progress.percent) {
      console.log(`⏳ Progress: ${Math.round(progress.percent)}%`);
    }
  })
  .on('end', () => {
    console.log('🎉 All frames extracted successfully!');
    // Count the number of frames extracted
    const files = fs.readdirSync(outputDir).filter(file => file.endsWith('.png'));
    console.log(`📸 Total frames extracted: ${files.length}`);
  })
  .on('error', (err) => {
    console.error('❌ Error:', err.message);
  })
  .outputOptions([
    '-vf', `fps=${framesPerSecond}`, // Extract frames based on framesPerSecond variable
    '-q:v', '2'     // High quality
  ])
  .output(path.join(outputDir, 'frame-%05d.png'))
  .run();
