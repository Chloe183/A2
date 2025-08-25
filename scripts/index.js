let entryAnimationComplete = false;
        
        // Start entry animations on page load
        window.addEventListener('load', () => {
            const planet1 = document.querySelector('.planet1');
            const planet2 = document.querySelector('.planet2');
            
            if (planet1 && planet2) {
                // Trigger entry animations
                planet1.classList.add('animate-in');
                planet2.classList.add('animate-in');
                
                // Mark animations as complete after 2 seconds
                setTimeout(() => {
                    entryAnimationComplete = true;
                    console.log('Entry animations complete - scroll control enabled');
                }, 2000);
            }
        });

        // Scroll-triggered planet movement
        window.addEventListener('scroll', () => {
            // Wait for entry animations to complete
            if (!entryAnimationComplete) return;
            
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollProgress = Math.min(1, scrollY / (documentHeight - windowHeight));
            
            const planet1 = document.querySelector('.planet1');
            const planet2 = document.querySelector('.planet2');
            
            if (!planet1 || !planet2) return;
            
            // Remove animation classes to allow manual control
            planet1.classList.remove('animate-in');
            planet2.classList.remove('animate-in');
            
            // Planet 1: moves from top-right (5%, 5%) toward bottom-left
            const planet1Right = -10 + (-scrollProgress * 10); // 5% to 80% (moves left)
            const planet1Top = -30 + (-scrollProgress * 10);   // 5% to 80% (moves down)
            const planet1Opacity = Math.max(0, 1 - (scrollProgress * 1)); // fade from 1 to 0

            // Planet 2: moves from bottom-left (5%, 5%) toward top-right
            const planet2Left = -10 + (-scrollProgress * 10);   // 5% to 80% (moves right)
            const planet2Bottom = -20 + (-scrollProgress * 10); // 5% to 80% (moves up)
            const planet2Opacity = Math.max(0, 1 - (scrollProgress * 1)); // fade from 1 to 0

            // Apply positions
            planet1.style.right = `${planet1Right}%`;
            planet1.style.top = `${planet1Top}%`;
            planet1.style.opacity = planet1Opacity;
            
            planet2.style.left = `${planet2Left}%`;
            planet2.style.bottom = `${planet2Bottom}%`;
            planet2.style.opacity = planet2Opacity;
        });

        // Sun popup functionality
        const sun = document.querySelector('.sun');
        const sunPopup = document.getElementById('sunPopup');
        const closePopup = document.getElementById('closePopup');

        // Show popup when sun is clicked
        sun.addEventListener('click', () => {
            sunPopup.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        // Close popup when close button is clicked
        closePopup.addEventListener('click', () => {
            sunPopup.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restore scrolling
        });

        // Close popup when clicking outside the content
        sunPopup.addEventListener('click', (e) => {
            if (e.target === sunPopup) {
                sunPopup.classList.remove('active');
                document.body.style.overflow = 'auto'; // Restore scrolling
            }
        });

        // Close popup with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && sunPopup.classList.contains('active')) {
                sunPopup.classList.remove('active');
                document.body.style.overflow = 'auto'; // Restore scrolling
            }
        });

        // Ring speed control on sun hover
        const ring1 = document.querySelector('.ring1');
        const ring2 = document.querySelector('.ring2');
        const ring3 = document.querySelector('.ring3');

        // Add hover event listeners to the sun
        sun.addEventListener('mouseenter', () => {
            // Apply fast rotations
            ring1.style.animation = 'rotateRing1Fast 5s linear infinite';
            ring2.style.animation = 'rotateRing2Fast 3s linear infinite reverse';
            ring3.style.animation = 'rotateRing3Fast 2s linear infinite';
        });

        sun.addEventListener('mouseleave', () => {
            // Restore normal rotations
            ring1.style.animation = 'rotateRing1 20s linear infinite';
            ring2.style.animation = 'rotateRing2 15s linear infinite reverse';
            ring3.style.animation = 'rotateRing3 10s linear infinite';
        });