// All other image files except Primary.jpeg
const otherImages = [
    'Images/WhatsApp Image 2026-02-04 at 00.05.11 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.11 (2).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.11.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.12 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.12 (2).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.12.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.13 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.13 (2).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.13.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.14 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.14.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.15 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.15.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.16 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.05.16.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.04 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.04.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.05 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.05 (2).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.05 (3).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.05.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.06 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.06 (2).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.06.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.07 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.07 (2).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.07.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.08 (1).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.08 (2).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.08 (3).jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.08.jpeg',
    'Images/WhatsApp Image 2026-02-04 at 00.10.09.jpeg'
];

const loveEmojis = ['❤️', '💕', '💖', '💗', '💓', '💞', '💝', '💘', '🥰', '😍', '💑', '💏', '🌹', '💐'];

// Heart shape coordinates (parametric equation)
function getHeartShapePosition(t, scale = 1) {
    const x = scale * 16 * Math.pow(Math.sin(t), 3);
    const y = -scale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x, y };
}

// Generate positions along a heart shape with spacing to prevent overlap
function generateHeartPositions(count) {
    const positions = [];
    const occupiedPositions = [];
    const minDistance = window.innerWidth < 768 ? 120 : window.innerWidth < 1200 ? 160 : 240; // Minimum distance between images
    
    for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        const scale = window.innerWidth < 768 ? 8 : window.innerWidth < 1200 ? 12 : 15;
        const pos = getHeartShapePosition(t, scale);
        
        // Center the heart on screen
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        let finalX = centerX + pos.x;
        let finalY = centerY + pos.y;
        
        // Check for overlap and adjust position if needed
        let attempts = 0;
        let tooClose = true;
        
        while (tooClose && attempts < 10) {
            tooClose = false;
            for (const occupied of occupiedPositions) {
                const distance = Math.sqrt(
                    Math.pow(finalX - occupied.x, 2) + 
                    Math.pow(finalY - occupied.y, 2)
                );
                if (distance < minDistance) {
                    tooClose = true;
                    // Adjust position slightly
                    const angle = Math.random() * Math.PI * 2;
                    finalX += Math.cos(angle) * 50;
                    finalY += Math.sin(angle) * 50;
                    break;
                }
            }
            attempts++;
        }
        
        positions.push({ x: finalX, y: finalY });
        occupiedPositions.push({ x: finalX, y: finalY });
    }
    return positions;
}

// Initialize the animation sequence
function initAnimation() {
    const heartContainer = document.getElementById('heartContainer');
    const primaryImage = document.getElementById('primaryImage');
    const loveMessages = document.getElementById('loveMessages');
    const floatingImagesContainer = document.getElementById('floatingImages');
    const floatingEmojisContainer = document.getElementById('floatingEmojis');

    // Step 1: Open the heart after 1 second
    setTimeout(() => {
        heartContainer.classList.add('open');
    }, 1000);

    // Step 2: Show primary image after heart opens
    setTimeout(() => {
        primaryImage.classList.add('show');
    }, 3000);

    // Step 3: Show love messages
    setTimeout(() => {
        loveMessages.classList.add('show');
    }, 4500);

    // Step 4: Start floating images and emojis after primary image appears
    setTimeout(() => {
        startFloatingAnimation();
    }, 5000);
}

// Create and animate floating images spread across entire display
function startFloatingAnimation() {
    const floatingImagesContainer = document.getElementById('floatingImages');
    const floatingEmojisContainer = document.getElementById('floatingEmojis');
    
    let imageIndex = 0;
    let emojiIndex = 0;
    const activePositions = []; // Track currently active positions
    const minSpacing = window.innerWidth < 768 ? 120 : window.innerWidth < 1200 ? 160 : 240;

    // Generate heart shape positions with spacing
    const heartPositions = generateHeartPositions(otherImages.length);

    // Function to get safe random position
    function getSafeRandomPosition() {
        let attempts = 0;
        let position;
        let isSafe = false;
        
        while (!isSafe && attempts < 20) {
            position = {
                x: Math.random() * (window.innerWidth - 250) + 125,
                y: Math.random() * (window.innerHeight - 250) + 125
            };
            
            isSafe = true;
            for (const active of activePositions) {
                const distance = Math.sqrt(
                    Math.pow(position.x - active.x, 2) + 
                    Math.pow(position.y - active.y, 2)
                );
                if (distance < minSpacing) {
                    isSafe = false;
                    break;
                }
            }
            attempts++;
        }
        return position;
    }

    // Create floating images at intervals - spread across screen without overlap
    const imageInterval = setInterval(() => {
        if (imageIndex >= otherImages.length) {
            imageIndex = 0; // Loop back to start
        }

        // Randomly decide between heart formation and random spread
        const useHeartPosition = Math.random() > 0.3; // 70% in heart, 30% spread
        const targetPosition = useHeartPosition 
            ? heartPositions[imageIndex % heartPositions.length]
            : getSafeRandomPosition();

        // Add to active positions temporarily
        activePositions.push(targetPosition);
        
        // Remove from active positions after animation completes
        setTimeout(() => {
            const index = activePositions.indexOf(targetPosition);
            if (index > -1) activePositions.splice(index, 1);
        }, 8000);

        createFloatingImage(
            otherImages[imageIndex],
            targetPosition,
            floatingImagesContainer
        );
        
        imageIndex++;
    }, 800); // Increased interval to 800ms to reduce overlap

    // Create floating emojis at intervals - spread everywhere with spacing
    const emojiInterval = setInterval(() => {
        const emoji = loveEmojis[emojiIndex % loveEmojis.length];
        
        // Same pattern as images - mix of heart formation and random spread
        const useHeartPosition = Math.random() > 0.4;
        const targetPosition = useHeartPosition 
            ? heartPositions[emojiIndex % heartPositions.length]
            : getSafeRandomPosition();
        
        createFloatingEmoji(emoji, targetPosition, floatingEmojisContainer);
        emojiIndex++;
    }, 500); // Increased interval to 500ms
}

// Create a floating image element
function createFloatingImage(imageSrc, targetPosition, container) {
    const img = document.createElement('img');
    img.src = imageSrc;
    img.className = 'floating-image';
    
    // Random starting position at bottom
    const startX = Math.random() * window.innerWidth;
    img.style.left = startX + 'px';
    img.style.bottom = '-100px';
    
    // Random animation delay and duration for variety
    const delay = Math.random() * 0.5;
    const duration = 6 + Math.random() * 3;
    img.style.animationDelay = delay + 's';
    img.style.animationDuration = duration + 's';
    
    container.appendChild(img);
    
    // Animate towards heart position
    setTimeout(() => {
        img.style.transition = `all ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        img.style.left = targetPosition.x + 'px';
        img.style.top = targetPosition.y + 'px';
    }, 100);
    
    // Remove image after animation completes
    setTimeout(() => {
        img.remove();
    }, (duration + delay + 1) * 1000);
}

// Create a floating emoji element - same pattern as images
function createFloatingEmoji(emoji, targetPosition, container) {
    const emojiEl = document.createElement('div');
    emojiEl.className = 'floating-emoji';
    emojiEl.textContent = emoji;
    
    // Random starting position at bottom
    const startX = Math.random() * window.innerWidth;
    emojiEl.style.left = startX + 'px';
    emojiEl.style.bottom = '-100px';
    
    // Random animation delay and duration for variety
    const delay = Math.random() * 0.5;
    const duration = 6 + Math.random() * 3;
    emojiEl.style.animationDelay = delay + 's';
    emojiEl.style.animationDuration = duration + 's';
    
    container.appendChild(emojiEl);
    
    // Animate towards target position (same as images)
    setTimeout(() => {
        emojiEl.style.transition = `all ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        emojiEl.style.left = targetPosition.x + 'px';
        emojiEl.style.top = targetPosition.y + 'px';
    }, 100);
    
    // Remove emoji after animation completes
    setTimeout(() => {
        emojiEl.remove();
    }, (duration + delay + 1) * 1000);
}

// Handle window resize - regenerate heart positions
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Clear existing floating elements
        document.getElementById('floatingImages').innerHTML = '';
        document.getElementById('floatingEmojis').innerHTML = '';
    }, 500);
});

// Add parallax effect to background hearts on mouse move
document.addEventListener('mousemove', (e) => {
    const hearts = document.querySelectorAll('.bg-heart');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    hearts.forEach((heart, index) => {
        const speed = (index + 1) * 0.02;
        const x = (mouseX - 0.5) * 50 * speed;
        const y = (mouseY - 0.5) * 50 * speed;
        heart.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Add sparkle effect on primary image click
document.getElementById('primaryImage').addEventListener('click', () => {
    const img = document.querySelector('.primary-image-container img');
    img.style.animation = 'none';
    setTimeout(() => {
        img.style.animation = 'pulse 3s ease-in-out infinite';
    }, 10);
});

// Smooth scroll to messages when button is clicked
document.getElementById('readMessagesBtn').addEventListener('click', () => {
    const messageCards = document.querySelector('.message-card');
    if (messageCards) {
        messageCards.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }
});

// Initialize when page loads
window.addEventListener('load', initAnimation);

// Preload images for smooth animation
window.addEventListener('DOMContentLoaded', () => {
    otherImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});
