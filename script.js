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

            // Trigger the fade-out animation on the lock screen
            lockScreen.classList.add('fade-out');

            // Wait for lock screen fade-out animation to complete (500ms)
            setTimeout(() => {
                lockScreen.classList.remove('active', 'fade-out');
                
                // Show the message screen
                messageScreen.classList.add('active');

                // Create floating hearts effect when unlocked
                createFloatingHearts();
            }, 500);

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
        const heartCount = 20; // Increased count for a richer look

        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.style.position = 'fixed'; // Keep fixed relative to screen size even during scroll
                heart.style.fontSize = Math.random() * 20 + 15 + 'px'; // Slightly larger hearts
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.bottom = '-30px';
                heart.style.opacity = Math.random() * 0.5 + 0.4;
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '9999'; // Render above other elements

                // Animation settings
                const duration = Math.random() * 3000 + 4000; // 4-7s for slower, more graceful float
                heart.style.transition = `transform ${duration}ms cubic-bezier(0.1, 0.8, 0.3, 1), opacity ${duration}ms ease-out`;

                container.appendChild(heart);

                // Trigger animation
                requestAnimationFrame(() => {
                    heart.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
                    heart.style.opacity = '0';
                });

                // Cleanup
                setTimeout(() => {
                    heart.remove();
                }, duration);
            }, i * 250);
        }
    }
});
