
        function initializeApplication() {
            
            /* --- 1. SPA ROUTING --- */
            const navigationElements = document.querySelectorAll('.nav-link, .nav-btn');
            const pageSections = document.querySelectorAll('.page');
            const mobileMenuContainer = document.getElementById('navLinks');

            function performNavigation(targetId) {
                if (!targetId) return;
                
                // Hide all sections
                pageSections.forEach(page => page.classList.remove('active'));
                
                // Show requested section safely
                const targetPage = document.getElementById(targetId);
                if (targetPage) targetPage.classList.add('active');
                
                // Update active link styles
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active-link');
                    if(link.getAttribute('data-target') === targetId) {
                        link.classList.add('active-link');
                    }
                });

                // Collapse mobile menu upon selection
                if(mobileMenuContainer && mobileMenuContainer.classList.contains('active')) {
                    mobileMenuContainer.classList.remove('active');
                }

                // Reset scroll coordinates and animations
                window.scrollTo({top: 0, behavior: 'smooth'});
                setTimeout(handleScrollAnimations, 50);
                
                // Trigger stats counter animation exclusively on the home screen
                if(targetId === 'home') triggerCounters();
            }

            navigationElements.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const routeTarget = link.getAttribute('data-target');
                    performNavigation(routeTarget);
                });
            });


            /* --- 3. MOBILE HAMBURGER MENU --- */
            const menuToggleBtn = document.getElementById('hamburger');
            if (menuToggleBtn && mobileMenuContainer) {
                menuToggleBtn.addEventListener('click', () => {
                    mobileMenuContainer.classList.toggle('active');
                });
            }

            /* --- 4. SCROLL PROGRESS BAR & REVEAL ANIMATIONS --- */
            const progressBarElement = document.getElementById('scrollProgress');
            const returnToTopBtn = document.getElementById('scrollTopBtn');
            const animateElements = document.querySelectorAll('.reveal');

            function handleScrollAnimations() {
                const viewportHeight = window.innerHeight;
                animateElements.forEach(element => {
                    // Prevent querying hidden tabs to boost performance safely
                    if(element.closest('.page.active')) {
                        const topPosition = element.getBoundingClientRect().top;
                        if (topPosition < viewportHeight - 50) {
                            element.classList.add('active');
                        }
                    }
                });
            }

            window.addEventListener('scroll', () => {
                const scrolledDistance = document.body.scrollTop || document.documentElement.scrollTop;
                const scrollableHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const percentageScrolled = (scrolledDistance / scrollableHeight) * 100;
                
                if (progressBarElement) progressBarElement.style.width = percentageScrolled + "%";
                
                if (returnToTopBtn) {
                    if (scrolledDistance > 300) {
                        returnToTopBtn.classList.add('visible');
                    } else {
                        returnToTopBtn.classList.remove('visible');
                    }
                }
                handleScrollAnimations();
            });

            if (returnToTopBtn) {
                returnToTopBtn.addEventListener('click', () => {
                    window.scrollTo({top: 0, behavior: 'smooth'});
                });
            }

            // Initial manual trigger
            setTimeout(handleScrollAnimations, 100);

            /* --- 5. ANIMATED NUMBER COUNTERS --- */
            let isCounterExecuted = false;
            function triggerCounters() {
                if(isCounterExecuted) return; 
                
                const statsCounters = document.querySelectorAll('.counter');
                if(!statsCounters || statsCounters.length === 0) return;
                
                statsCounters.forEach(counter => {
                    counter.innerText = '0';
                    const targetValue = +counter.getAttribute('data-target');
                    const animationDuration = 2000; 
                    const stepValue = targetValue / (animationDuration / 20); 
                    
                    const updateUI = () => {
                        const currentValue = +counter.innerText;
                        if (currentValue < targetValue) {
                            counter.innerText = Math.ceil(currentValue + stepValue);
                            setTimeout(updateUI, 20);
                        } else {
                            counter.innerText = targetValue;
                        }
                    };
                    updateUI();
                });
                isCounterExecuted = true;
            }
            // Trigger by default on initialization
            triggerCounters(); 

            /* --- 6. REAL-TIME SEARCH FILTERS --- */
            function configureSearch(inputId, targetClassSelector) {
                const searchInput = document.getElementById(inputId);
                if (!searchInput) return;
                
                searchInput.addEventListener('input', (e) => {
                    const query = e.target.value.toLowerCase();
                    const targetItems = document.querySelectorAll(targetClassSelector);
                    targetItems.forEach(item => {
                        const searchTags = item.getAttribute('data-title') || '';
                        item.style.display = searchTags.includes(query) ? 'block' : 'none';
                    });
                });
            }
            configureSearch('searchBooks', '.search-item');
            configureSearch('searchEvents', '.event-item');

            /* --- 7. DYNAMIC GALLERY FILTERS --- */
            const filterButtons = document.querySelectorAll('.filter-btn');
            const imageItems = document.querySelectorAll('.gallery-item');
            
            if (filterButtons.length > 0 && imageItems.length > 0) {
                filterButtons.forEach(btn => {
                    btn.addEventListener('click', () => {
                        filterButtons.forEach(b => {
                            b.classList.add('btn-outline');
                            b.classList.remove('btn');
                        });
                        btn.classList.remove('btn-outline');
                        btn.classList.add('btn');

                        const filterCategory = btn.getAttribute('data-filter');
                        imageItems.forEach(item => {
                            if(filterCategory === 'all' || item.getAttribute('data-category') === filterCategory) {
                                item.style.display = 'block';
                                item.classList.remove('active');
                                setTimeout(() => item.classList.add('active'), 20);
                            } else {
                                item.style.display = 'none';
                            }
                        });
                    });
                });
            }

            /* --- 8. QUOTES ENGINE --- */
            const quoteLibrary = [
                "Be the change that you wish to see in the world.",
                "An eye for an eye will only make the whole world blind.",
                "The best way to find yourself is to lose yourself in the service of others.",
                "Live as if you were to die tomorrow. Learn as if you were to live forever.",
                "First they ignore you, then they laugh at you, then they fight you, then you win.",
                "Strength does not come from physical capacity. It comes from an indomitable will.",
                "In a gentle way, you can shake the world."
            ];
            
            const displayQuoteArea = document.getElementById('randomQuote');
            const newQuoteActionBtn = document.getElementById('generateQuoteBtn');
            const clipBoardBtn = document.getElementById('copyQuoteBtn');
            
            if (newQuoteActionBtn && displayQuoteArea) {
                newQuoteActionBtn.addEventListener('click', () => {
                    displayQuoteArea.style.opacity = 0;
                    setTimeout(() => {
                        const randomIdx = Math.floor(Math.random() * quoteLibrary.length);
                        displayQuoteArea.innerText = `"${quoteLibrary[randomIdx]}"`;
                        displayQuoteArea.style.opacity = 1;
                    }, 300);
                });
            }

            if (clipBoardBtn && displayQuoteArea) {
                clipBoardBtn.addEventListener('click', () => {
                    navigator.clipboard.writeText(displayQuoteArea.innerText).then(() => {
                        const originalBtnLabel = clipBoardBtn.innerText;
                        clipBoardBtn.innerText = "Copied!";
                        setTimeout(() => clipBoardBtn.innerText = originalBtnLabel, 2000);
                    }).catch(err => alert("Failed to copy text."));
                });
            }

            /* --- 9. CONTACT FORM VALIDATION --- */
            const formElement = document.getElementById('contactForm');
            if (formElement) {
                formElement.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const submitBtn = formElement.querySelector('button[type="submit"]');
                    const originalBtnText = submitBtn.innerText;
                    
                    submitBtn.innerText = "Sending...";
                    setTimeout(() => {
                        alert("Thank you! Your message has been sent successfully.");
                        formElement.reset();
                        submitBtn.innerText = originalBtnText;
                    }, 1200);
                });
            }

            /* --- 10. PLACEHOLDER BUTTON FEEDBACK --- */
            // Apply listener to all layout buttons that don't have inherent logic yet to verify functionality.
            const genericActionButtons = document.querySelectorAll('.action-btn');
            genericActionButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    alert('UI Demo: This feature would open a PDF or a new page in a real database environment.');
                });
            });
        }

        // Extremely robust initializer to ensure JS fires regardless of the testing environment/sandbox
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initializeApplication);
        } else {
            initializeApplication();
        }
        window.addEventListener("scroll",function(){

const header=document.querySelector("header");

if(window.scrollY>80){

header.classList.add("scrolled");

}else{

header.classList.remove("scrolled");

}

});

