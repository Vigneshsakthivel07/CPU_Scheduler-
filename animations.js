// ===== ANIMATED BACKGROUND EFFECTS =====

function createFloatingBlocks() {
    const containers = document.querySelectorAll('.process-blocks');

    containers.forEach(container => {
        // Clear existing blocks
        container.innerHTML = '';

        // Create floating process blocks
        const blockCount = 15;

        for (let i = 0; i < blockCount; i++) {
            const block = document.createElement('div');
            block.className = 'floating-block';

            // Random size
            const size = Math.random() * 40 + 20;
            block.style.width = size + 'px';
            block.style.height = size + 'px';

            // Random position
            block.style.left = Math.random() * 100 + '%';
            block.style.top = Math.random() * 100 + '%';

            // Random animation duration
            const duration = Math.random() * 20 + 15;
            block.style.animationDuration = duration + 's';

            // Random delay
            const delay = Math.random() * 5;
            block.style.animationDelay = delay + 's';

            // Random color
            const colors = [
                'rgba(0, 212, 255, 0.1)',
                'rgba(181, 55, 255, 0.1)',
                'rgba(255, 0, 85, 0.1)',
                'rgba(0, 255, 136, 0.1)'
            ];
            block.style.background = colors[Math.floor(Math.random() * colors.length)];
            block.style.border = '1px solid ' + colors[Math.floor(Math.random() * colors.length)].replace('0.1', '0.3');

            container.appendChild(block);
        }
    });

    // Add CSS for floating blocks
    addFloatingBlocksCSS();
}

function addFloatingBlocksCSS() {
    // Check if style already exists
    if (document.getElementById('floating-blocks-style')) {
        return;
    }

    const style = document.createElement('style');
    style.id = 'floating-blocks-style';
    style.textContent = `
        .floating-block {
            position: absolute;
            border-radius: 10px;
            animation: float linear infinite;
            opacity: 0.6;
            backdrop-filter: blur(5px);
            box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
        }
        
        @keyframes float {
            0% {
                transform: translate(0, 0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.6;
            }
            90% {
                opacity: 0.6;
            }
            100% {
                transform: translate(calc(var(--tx, 100px)), calc(var(--ty, -100vh))) rotate(360deg);
                opacity: 0;
            }
        }
        
        .floating-block:nth-child(odd) {
            --tx: 50px;
            --ty: -120vh;
        }
        
        .floating-block:nth-child(even) {
            --tx: -50px;
            --ty: -110vh;
        }
        
        .floating-block:nth-child(3n) {
            --tx: 100px;
            --ty: -115vh;
        }
        
        .floating-block:nth-child(4n) {
            --tx: -80px;
            --ty: -125vh;
        }
    `;

    document.head.appendChild(style);
}

// ===== ALGORITHM-SPECIFIC BACKGROUND ANIMATIONS =====

function updateBackgroundForAlgorithm(algorithm) {
    const bg = document.querySelector('.simulator-bg');
    if (!bg) return;

    // Remove existing animation classes
    bg.classList.remove('fcfs-bg', 'sjf-bg', 'rr-bg', 'priority-bg', 'srtf-bg');

    // Add algorithm-specific class
    switch (algorithm) {
        case 'fcfs':
            bg.classList.add('fcfs-bg');
            createQueueAnimation(bg);
            break;
        case 'sjf-np':
        case 'sjf-p':
            bg.classList.add('sjf-bg');
            createShrinkingBlocksAnimation(bg);
            break;
        case 'srtf':
            bg.classList.add('srtf-bg');
            createDynamicBlocksAnimation(bg);
            break;
        case 'rr':
            bg.classList.add('rr-bg');
            createCircularAnimation(bg);
            break;
        case 'priority-np':
        case 'priority-p':
        case 'priority-rr':
            bg.classList.add('priority-bg');
            createLayeredAnimation(bg);
            break;
    }
}

function createQueueAnimation(container) {
    const processBlocks = container.querySelector('.process-blocks');
    if (!processBlocks) return;

    processBlocks.innerHTML = '';

    // Create blocks moving in a queue
    for (let i = 0; i < 8; i++) {
        const block = document.createElement('div');
        block.className = 'queue-block';
        block.style.animationDelay = (i * 0.5) + 's';
        processBlocks.appendChild(block);
    }

    addQueueAnimationCSS();
}

function createShrinkingBlocksAnimation(container) {
    const processBlocks = container.querySelector('.process-blocks');
    if (!processBlocks) return;

    processBlocks.innerHTML = '';

    for (let i = 0; i < 6; i++) {
        const block = document.createElement('div');
        block.className = 'shrinking-block';
        block.style.animationDelay = (i * 1) + 's';
        block.style.left = (15 + i * 12) + '%';
        processBlocks.appendChild(block);
    }

    addShrinkingBlocksCSS();
}

function createDynamicBlocksAnimation(container) {
    const processBlocks = container.querySelector('.process-blocks');
    if (!processBlocks) return;

    processBlocks.innerHTML = '';

    for (let i = 0; i < 10; i++) {
        const block = document.createElement('div');
        block.className = 'dynamic-block';
        block.style.animationDelay = (i * 0.3) + 's';
        block.style.left = Math.random() * 80 + 10 + '%';
        processBlocks.appendChild(block);
    }

    addDynamicBlocksCSS();
}

function createCircularAnimation(container) {
    const processBlocks = container.querySelector('.process-blocks');
    if (!processBlocks) return;

    processBlocks.innerHTML = '';

    const circleContainer = document.createElement('div');
    circleContainer.className = 'circular-container';

    for (let i = 0; i < 8; i++) {
        const block = document.createElement('div');
        block.className = 'circular-block';
        block.style.animationDelay = (i * 0.5) + 's';
        const angle = (i / 8) * 360;
        block.style.setProperty('--angle', angle + 'deg');
        circleContainer.appendChild(block);
    }

    processBlocks.appendChild(circleContainer);
    addCircularAnimationCSS();
}

function createLayeredAnimation(container) {
    const processBlocks = container.querySelector('.process-blocks');
    if (!processBlocks) return;

    processBlocks.innerHTML = '';

    // Create 3 priority layers
    for (let layer = 0; layer < 3; layer++) {
        const layerDiv = document.createElement('div');
        layerDiv.className = 'priority-layer';
        layerDiv.style.top = (20 + layer * 25) + '%';
        layerDiv.style.animationDelay = (layer * 0.5) + 's';

        for (let i = 0; i < 4; i++) {
            const block = document.createElement('div');
            block.className = 'priority-block';
            block.style.animationDelay = (i * 0.3) + 's';
            layerDiv.appendChild(block);
        }

        processBlocks.appendChild(layerDiv);
    }

    addLayeredAnimationCSS();
}

// ===== CSS INJECTION FOR ANIMATIONS =====

function addQueueAnimationCSS() {
    if (document.getElementById('queue-animation-style')) return;

    const style = document.createElement('style');
    style.id = 'queue-animation-style';
    style.textContent = `
        .queue-block {
            position: absolute;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(181, 55, 255, 0.2));
            border: 2px solid rgba(0, 212, 255, 0.4);
            border-radius: 10px;
            left: -100px;
            top: 50%;
            transform: translateY(-50%);
            animation: queueMove 8s linear infinite;
        }
        
        @keyframes queueMove {
            0% {
                left: -100px;
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                left: 110%;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function addShrinkingBlocksCSS() {
    if (document.getElementById('shrinking-blocks-style')) return;

    const style = document.createElement('style');
    style.id = 'shrinking-blocks-style';
    style.textContent = `
        .shrinking-block {
            position: absolute;
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, rgba(181, 55, 255, 0.2), rgba(255, 0, 85, 0.2));
            border: 2px solid rgba(181, 55, 255, 0.4);
            border-radius: 10px;
            top: 40%;
            animation: shrinkAndFade 6s ease-in-out infinite;
        }
        
        @keyframes shrinkAndFade {
            0%, 100% {
                transform: scale(1) translateY(0);
                opacity: 0;
            }
            20% {
                opacity: 1;
            }
            50% {
                transform: scale(0.3) translateY(-100px);
                opacity: 1;
            }
            80% {
                opacity: 0.5;
            }
        }
    `;
    document.head.appendChild(style);
}

function addDynamicBlocksCSS() {
    if (document.getElementById('dynamic-blocks-style')) return;

    const style = document.createElement('style');
    style.id = 'dynamic-blocks-style';
    style.textContent = `
        .dynamic-block {
            position: absolute;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 212, 255, 0.2));
            border: 2px solid rgba(0, 255, 136, 0.4);
            border-radius: 8px;
            top: 60%;
            animation: dynamicMove 5s ease-in-out infinite;
        }
        
        @keyframes dynamicMove {
            0%, 100% {
                transform: translateY(0) scale(1);
                opacity: 0;
            }
            25% {
                opacity: 1;
            }
            50% {
                transform: translateY(-200px) scale(0.5);
            }
            75% {
                opacity: 0.8;
            }
        }
    `;
    document.head.appendChild(style);
}

function addCircularAnimationCSS() {
    if (document.getElementById('circular-animation-style')) return;

    const style = document.createElement('style');
    style.id = 'circular-animation-style';
    style.textContent = `
        .circular-container {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 300px;
            height: 300px;
            transform: translate(-50%, -50%);
        }
        
        .circular-block {
            position: absolute;
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, rgba(0, 212, 255, 0.3), rgba(181, 55, 255, 0.3));
            border: 2px solid rgba(0, 212, 255, 0.5);
            border-radius: 50%;
            top: 50%;
            left: 50%;
            animation: rotateCircular 8s linear infinite;
            transform-origin: 0 0;
        }
        
        @keyframes rotateCircular {
            0% {
                transform: rotate(var(--angle)) translateX(150px) rotate(calc(-1 * var(--angle)));
                opacity: 0.3;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: rotate(calc(var(--angle) + 360deg)) translateX(150px) rotate(calc(-1 * (var(--angle) + 360deg)));
                opacity: 0.3;
            }
        }
    `;
    document.head.appendChild(style);
}

function addLayeredAnimationCSS() {
    if (document.getElementById('layered-animation-style')) return;

    const style = document.createElement('style');
    style.id = 'layered-animation-style';
    style.textContent = `
        .priority-layer {
            position: absolute;
            left: 10%;
            width: 80%;
            height: 80px;
            display: flex;
            gap: 20px;
            align-items: center;
            animation: layerFloat 6s ease-in-out infinite;
        }
        
        .priority-layer:nth-child(1) {
            border: 2px solid rgba(255, 0, 85, 0.3);
            background: rgba(255, 0, 85, 0.05);
        }
        
        .priority-layer:nth-child(2) {
            border: 2px solid rgba(0, 212, 255, 0.3);
            background: rgba(0, 212, 255, 0.05);
        }
        
        .priority-layer:nth-child(3) {
            border: 2px solid rgba(0, 255, 136, 0.3);
            background: rgba(0, 255, 136, 0.05);
        }
        
        .priority-block {
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, rgba(181, 55, 255, 0.3), rgba(255, 0, 85, 0.3));
            border: 2px solid rgba(181, 55, 255, 0.5);
            border-radius: 8px;
            animation: priorityPulse 2s ease-in-out infinite;
        }
        
        @keyframes layerFloat {
            0%, 100% {
                transform: translateX(0);
            }
            50% {
                transform: translateX(30px);
            }
        }
        
        @keyframes priorityPulse {
            0%, 100% {
                transform: scale(1);
                opacity: 0.6;
            }
            50% {
                transform: scale(1.1);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== CARD TILT EFFECT =====
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.algo-card, .feature-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});

// ===== SMOOTH SCROLL =====
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.algo-card, .feature-card, .stat-card');
    animatedElements.forEach(el => observer.observe(el));
});
