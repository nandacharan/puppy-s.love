document.addEventListener('DOMContentLoaded', function() {
    // Surprise button functionality
    const surpriseBtn = document.getElementById('surpriseBtn');
    const surpriseContent = document.getElementById('surpriseContent');
    
    surpriseBtn.addEventListener('click', function() {
        surpriseContent.classList.add('show');
        surpriseBtn.style.display = 'none';
        
        // Add confetti effect
        createConfetti();
        
        // Play a sweet animation
        animateReasonCards();
    });
    
    // Create confetti effect
    function createConfetti() {
        const colors = ['#ff6b6b', '#ee5a24', '#d63384', '#667eea', '#764ba2'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
        }
    }
    
    function createConfettiPiece(color) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = color;
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
    
    // Add confetti animation to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confettiFall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Animate reason cards
    function animateReasonCards() {
        const cards = document.querySelectorAll('.reason-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.animation = 'pulse 0.6s ease';
            }, index * 200);
        });
    }
    
    // Add pulse animation
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(pulseStyle);
    
    // Add interactive hover effects to hearts
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5) rotate(15deg)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        heart.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Add click effect to sparkles
    const sparkles = document.querySelectorAll('.sparkle');
    sparkles.forEach(sparkle => {
        sparkle.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'sparkle 1s ease-in-out';
            }, 10);
        });
    });
    
    // Add typing effect to the main message
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
    
    // Smooth scroll reveal animation
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.message-section, .photo-section, .footer-section');
        
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const elementTop = reveal.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                reveal.style.opacity = '1';
                reveal.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize reveal elements
    const revealElements = document.querySelectorAll('.message-section, .photo-section, .footer-section');
    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    // Add scroll event listener
    window.addEventListener('scroll', revealOnScroll);
    
    // Initial reveal check
    revealOnScroll();
    
    // Add romantic background music toggle (optional)
    let musicPlaying = false;
    
    // Create a subtle click sound effect
    function playClickSound() {
        // Create audio context for a gentle click sound
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
    
    // Add click sound to interactive elements
    document.querySelectorAll('button, .reason-card, .photo-frame').forEach(element => {
        element.addEventListener('click', playClickSound);
    });
    
    // Add a special message that appears after some time
    setTimeout(() => {
        const specialMessage = document.createElement('div');
        specialMessage.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(45deg, #ff6b6b, #ee5a24);
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                animation: slideIn 0.5s ease;
                cursor: pointer;
            ">
                💕 You're amazing! 💕
            </div>
        `;
        
        const slideInStyle = document.createElement('style');
        slideInStyle.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(slideInStyle);
        
        document.body.appendChild(specialMessage);
        
        // Remove the message after 5 seconds
        setTimeout(() => {
            specialMessage.style.animation = 'slideOut 0.5s ease forwards';
            const slideOutStyle = document.createElement('style');
            slideOutStyle.textContent = `
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(slideOutStyle);
            
            setTimeout(() => {
                if (specialMessage.parentNode) {
                    specialMessage.parentNode.removeChild(specialMessage);
                }
            }, 500);
        }, 5000);
        
    }, 10000); // Appears after 10 seconds
});