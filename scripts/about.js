// Animation sequence
        window.addEventListener('load', function() {
            const pa1Image = document.getElementById('pa1');
            const pa2Image = document.getElementById('pa2');
            const typingText = document.getElementById('typingText');
            const typingText2 = document.getElementById('typingText2');
            
            // PA1 Animation Sequence
            setTimeout(() => {
                pa1Image.classList.add('fade-in-right');
            }, 500);
            
            setTimeout(() => {
                pa1Image.classList.add('floating');
            }, 2000);
            
            setTimeout(() => {
                startTypingEffect(typingText);
            }, 2500);
            
            // PA2 Animation Sequence (delayed to start after PA1)
            setTimeout(() => {
                pa2Image.classList.add('fade-in-left');
            }, 4000);
            
            setTimeout(() => {
                pa2Image.classList.add('floating');
            }, 5500);
            
            setTimeout(() => {
                startTypingEffect(typingText2);
            }, 6000);
            
            function startTypingEffect(element) {
                const text = element.textContent;
                element.textContent = '';
                element.style.opacity = '1';
                
                let i = 0;
                const typingSpeed = 50; // milliseconds per character
                
                function typeChar() {
                    if (i < text.length) {
                        element.textContent += text.charAt(i);
                        i++;
                        setTimeout(typeChar, typingSpeed);
                    }
                }
                
                typeChar();
            }
        });