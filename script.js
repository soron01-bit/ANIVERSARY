document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('unlock-form');
    const passwordInput = document.getElementById('password-input');
    const lockScreen = document.getElementById('lock-screen');
    const messageScreen = document.getElementById('message-screen');
    const errorMessage = document.getElementById('error-message');

    // The special date password
    // We'll normalize the input to make it more forgiving (lowercase, remove extra spaces)
    const CORRECT_PASSWORD = "19/05/2021";

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const userInput = passwordInput.value.trim().toLowerCase().replace(/\s+/g, ' ');

        if (userInput === CORRECT_PASSWORD) {
            // Success!
            errorMessage.classList.remove('show');

            // Add a small delay for smooth transition
            setTimeout(() => {
                // Hide lock screen
                lockScreen.classList.remove('active');
                lockScreen.classList.add('hidden');

                // Show message screen after a short delay to allow lock screen to fade out
                setTimeout(() => {
                    messageScreen.classList.remove('hidden');
                    messageScreen.classList.add('active');

                    // Create floating hearts effect when unlocked
                    createFloatingHearts();
                }, 400); // 400ms delay
            }, 200);

        } else {
            // Incorrect password
            errorMessage.classList.add('show');

            // Add shake animation
            form.classList.add('shake');

            // Remove shake class after animation completes
            setTimeout(() => {
                form.classList.remove('shake');
            }, 500);

            // Clear input for retry
            passwordInput.value = '';
            passwordInput.focus();
        }
    });

    // Helper function to create floating hearts when unlocked
    function createFloatingHearts() {
        const container = document.body;
        const heartCount = 15;

        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.style.position = 'absolute';
                heart.style.fontSize = Math.random() * 20 + 10 + 'px';
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.bottom = '-20px';
                heart.style.opacity = Math.random() * 0.5 + 0.3;
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '0';

                // Animation settings
                const duration = Math.random() * 3000 + 3000; // 3-6s
                heart.style.transition = `transform ${duration}ms linear, opacity ${duration}ms ease-out`;

                container.appendChild(heart);

                // Trigger animation
                requestAnimationFrame(() => {
                    heart.style.transform = `translateY(-100vh) rotate(${Math.random() * 360}deg)`;
                    heart.style.opacity = '0';
                });

                // Cleanup
                setTimeout(() => {
                    heart.remove();
                }, duration);
            }, i * 300);
        }
    }
});
