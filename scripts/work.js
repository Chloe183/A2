let currentSection = 1;
        const totalSections = 3;

        const prevArrow = document.getElementById('prevArrow');
        const nextArrow = document.getElementById('nextArrow');
        const indicators = document.querySelectorAll('.indicator');
        const sections = document.querySelectorAll('.work-section');

        // Function to show specific section
        function showSection(sectionNumber) {
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });

            // Remove active class from all indicators
            indicators.forEach(indicator => {
                indicator.classList.remove('active');
            });

            // Show target section
            const targetSection = document.getElementById(`section${sectionNumber}`);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            // Update indicator
            const targetIndicator = document.querySelector(`[data-section="${sectionNumber}"]`);
            if (targetIndicator) {
                targetIndicator.classList.add('active');
            }

            // Update current section
            currentSection = sectionNumber;

            // Update arrow states
            updateArrowStates();
        }

        // Function to update arrow visibility
        function updateArrowStates() {
            prevArrow.style.opacity = currentSection === 1 ? '0.5' : '1';
            nextArrow.style.opacity = currentSection === totalSections ? '0.5' : '1';
            
            prevArrow.disabled = currentSection === 1;
            nextArrow.disabled = currentSection === totalSections;
        }

        // Previous arrow click
        prevArrow.addEventListener('click', () => {
            if (currentSection > 1) {
                showSection(currentSection - 1);
            }
        });

        // Next arrow click
        nextArrow.addEventListener('click', () => {
            if (currentSection < totalSections) {
                showSection(currentSection + 1);
            }
        });

        // Indicator clicks
        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                const sectionNumber = parseInt(indicator.dataset.section);
                showSection(sectionNumber);
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' && currentSection > 1) {
                showSection(currentSection - 1);
            } else if (e.key === 'ArrowRight' && currentSection < totalSections) {
                showSection(currentSection + 1);
            }
        });

        // Initialize
        updateArrowStates();

        // Introduction toggle function
        function toggleIntroduction(sectionId) {
            const description = document.getElementById(`description-${sectionId}`);
            const button = document.querySelector(`#${sectionId} .intro-button`);
            
            if (description.classList.contains('visible')) {
                description.classList.remove('visible');
                description.classList.add('hidden');
                button.textContent = 'Show Introduction';
            } else {
                description.classList.remove('hidden');
                description.classList.add('visible');
                button.textContent = 'Hide Introduction';
            }
        }

        // Make function globally accessible
        window.toggleIntroduction = toggleIntroduction;

        // Play popup functionality
        // Popup functions for separate sections
        function openPlayPopup(sectionId) {
            const popup = document.getElementById(`popup-${sectionId}`);
            popup.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Initialize galleries based on section
            if (sectionId === 'section1') {
                initIconGallery();
            } else if (sectionId === 'section2') {
                initStoryboardGallery();
                initSceneGallery();
            }
        }

        function closePopup(sectionId) {
            const popup = document.getElementById(`popup-${sectionId}`);
            popup.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Close popup when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('play-popup')) {
                const popupId = e.target.id;
                const sectionId = popupId.replace('popup-', '');
                closePopup(sectionId);
            }
        });

        // Close popup with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.play-popup.active').forEach(popup => {
                    const sectionId = popup.id.replace('popup-', '');
                    closePopup(sectionId);
                });
            }
        });

        // Make function globally accessible
        window.openPlayPopup = openPlayPopup;

        // Gallery data
        const section1Icons = [
            'images/roman_icons-01.png',
            'images/roman_icons-02.png',
            'images/roman_icons-03.png',
            'images/roman_icons-04.png',
            'images/roman_icons-05.png',
            'images/roman_icons-06.png',
            'images/persian_icons-01.png',
            'images/persian_icons-02.png',
            'images/persian_icons-03.png',
            'images/persian_icons-04.png',
            'images/persian_icons-05.png',
            'images/persian_icons-06.png'
        ];

        const section2Storyboards = [
            'images/storyboard1.png',
            'images/storyboard2.png',
            'images/storyboard3.png',
            'images/storyboard4.png',
            'images/storyboard5.png',
            'images/storyboard6.png',
            'images/storyboard7.png',
            'images/storyboard8.png'
        ];

        const section2Scenes = [
            'images/scene1.jpg', 'images/scene2.jpg', 'images/scene3.jpg', 'images/scene4.jpg', 'images/scene5.jpg',
            'images/scene6.jpg', 'images/scene7.jpg', 'images/scene8.jpg', 'images/scene9.jpg', 'images/scene10.jpg',
            'images/scene11.jpg', 'images/scene12.jpg', 'images/scene13.jpg', 'images/scene14.jpg', 'images/scene15.jpg',
            'images/scene16.jpg', 'images/scene17.jpg', 'images/scene18.jpg', 'images/scene19.jpg', 'images/scene20.jpg',
            'images/scene21.jpg', 'images/scene22.jpg', 'images/scene23.jpg', 'images/scene24.jpg', 'images/scene25.jpg',
            'images/scene26.jpg', 'images/scene27.jpg', 'images/scene28.jpg', 'images/scene29.jpg', 'images/scene30.jpg',
            'images/scene31.jpg', 'images/scene32.jpg', 'images/scene33.jpg', 'images/scene34.jpg', 'images/scene35.jpg',
            'images/scene36.jpg', 'images/scene37.jpg', 'images/scene38.jpg', 'images/scene39.jpg', 'images/scene40.jpg',
            'images/scene41.jpg', 'images/scene42.jpg', 'images/scene43.jpg', 'images/scene44.jpg', 'images/scene45.jpg',
            'images/scene46.jpg', 'images/scene47.jpg', 'images/scene48.jpg', 'images/scene49.jpg', 'images/scene50.jpg',
            'images/scene51.jpg', 'images/scene52.jpg'
        ];

        // Gallery indices
        let currentIcon1Index = 0;
        let currentStoryboardIndex = 0;
        let currentSceneIndex = 0;

        // Section 1 - Icon Gallery Functions
        function initIconGallery() {
            currentIcon1Index = 0;
            updateIcon1();
        }

        function updateIcon1() {
            const iconImg = document.getElementById('currentIcon1');
            const prevBtn = document.getElementById('prevIcon1');
            const nextBtn = document.getElementById('nextIcon1');
            
            iconImg.src = section1Icons[currentIcon1Index];
            
            // Update button states
            prevBtn.disabled = currentIcon1Index === 0;
            nextBtn.disabled = currentIcon1Index === section1Icons.length - 1;
        }

        // Section 1 event listeners
        document.getElementById('prevIcon1').addEventListener('click', () => {
            if (currentIcon1Index > 0) {
                currentIcon1Index--;
                updateIcon1();
            }
        });

        document.getElementById('nextIcon1').addEventListener('click', () => {
            if (currentIcon1Index < section1Icons.length - 1) {
                currentIcon1Index++;
                updateIcon1();
            }
        });

        // Section 2 - Storyboard Gallery Functions
        function initStoryboardGallery() {
            currentStoryboardIndex = 0;
            updateStoryboard();
        }

        function updateStoryboard() {
            const storyboardImg = document.getElementById('currentStoryboard');
            const prevBtn = document.getElementById('prevStoryboard');
            const nextBtn = document.getElementById('nextStoryboard');
            
            storyboardImg.src = section2Storyboards[currentStoryboardIndex];
            
            // Update button states
            prevBtn.disabled = currentStoryboardIndex === 0;
            nextBtn.disabled = currentStoryboardIndex === section2Storyboards.length - 1;
        }

        // Storyboard event listeners
        document.getElementById('prevStoryboard').addEventListener('click', () => {
            if (currentStoryboardIndex > 0) {
                currentStoryboardIndex--;
                updateStoryboard();
            }
        });

        document.getElementById('nextStoryboard').addEventListener('click', () => {
            if (currentStoryboardIndex < section2Storyboards.length - 1) {
                currentStoryboardIndex++;
                updateStoryboard();
            }
        });

        // Section 2 - Scene Gallery Functions
        function initSceneGallery() {
            currentSceneIndex = 0;
            updateScene();
        }

        function updateScene() {
            const sceneImg = document.getElementById('currentScene');
            const prevBtn = document.getElementById('prevScene');
            const nextBtn = document.getElementById('nextScene');
            
            sceneImg.src = section2Scenes[currentSceneIndex];
            
            // Update button states
            prevBtn.disabled = currentSceneIndex === 0;
            nextBtn.disabled = currentSceneIndex === section2Scenes.length - 1;
        }

        // Scene event listeners
        document.getElementById('prevScene').addEventListener('click', () => {
            if (currentSceneIndex > 0) {
                currentSceneIndex--;
                updateScene();
            }
        });

        document.getElementById('nextScene').addEventListener('click', () => {
            if (currentSceneIndex < section2Scenes.length - 1) {
                currentSceneIndex++;
                updateScene();
            }
        });