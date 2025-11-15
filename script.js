var frameNumber = 0;
var totalFrames = 70; // Manually set to 70 frames - change this if needed
var playbackConst = 50; // lower numbers = faster playback
var setHeight = document.getElementById("set-height");
var frameImage = document.getElementById('frameImage');
var timeDisplay = document.getElementById('time');

// Option: Set frames manually instead of auto-detection
var useManualFrameCount = true;

// Load frame count and set up the page
async function initializeFrames() {
    if (useManualFrameCount) {
        // Use the manually set frame count
        setHeight.style.height = totalFrames * playbackConst + "px";
        updateFrame();
        console.log(`Using manual frame count: ${totalFrames} frames`);
        return;
    }
    
    try {
        // Auto-detect frame count
        let frameCount = 0;
        
        // Keep trying to load frames until we find the last one
        for (let i = 1; i <= 1000; i++) { // Increased limit to 1000
            const frameNum = String(i).padStart(5, '0');
            try {
                const response = await fetch(`./frames/frame-${frameNum}.png`);
                if (response.ok) {
                    frameCount = i;
                } else {
                    break;
                }
            } catch (error) {
                break;
            }
        }
        
        totalFrames = frameCount;
        
        if (totalFrames > 0) {
            // Set page height based on number of frames
            setHeight.style.height = totalFrames * playbackConst + "px";
            
            // Load first frame
            updateFrame();
            
            console.log(`Auto-detected ${totalFrames} frames`);
        } else {
            console.error('No frames found in ./frames/ directory');
        }
    } catch (error) {
        console.error('Error loading frames:', error);
    }
}

// Update the displayed frame based on scroll position
function updateFrame() {
    if (totalFrames === 0) return;
    
    // Calculate frame based on scroll position
    const scrollProgress = window.pageYOffset / (document.body.scrollHeight - window.innerHeight);
    frameNumber = Math.floor(scrollProgress * totalFrames) + 1;
    frameNumber = Math.max(1, Math.min(frameNumber, totalFrames));
    
    const frameNum = String(frameNumber).padStart(5, '0');
    frameImage.src = `./frames/frame-${frameNum}.png`;
    
    // Update time display
    if (timeDisplay) {
        timeDisplay.textContent = `Frame: ${frameNumber} / ${totalFrames}`;
    }
}

// Use requestAnimationFrame for smooth playback
function scrollPlay() {
    updateFrame();
    window.requestAnimationFrame(scrollPlay);
}

// Initialize when page loads
window.addEventListener('load', function() {
    initializeFrames();
    window.requestAnimationFrame(scrollPlay);
});