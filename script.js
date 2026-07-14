/**
 * Crowd Therapy Landing Page Interactivity
 * Focus: High-Conversion UX, Interactive Personality Quiz, Scroll Animations, Accordion
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Mobile Navigation Menu Toggle
    // ==========================================================================
    const mainHeader = document.querySelector('.main-header');
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navLinks = document.querySelectorAll('.nav-link, .cta-nav-button');

    if (mobileNavToggle) {
        mobileNavToggle.addEventListener('click', () => {
            mainHeader.classList.toggle('nav-open');
        });
    }

    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainHeader.classList.remove('nav-open');
        });
    });


    // ==========================================================================
    // 2. Scroll Progress Indicator
    // ==========================================================================
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollHeight > 0) {
            const percentage = (window.scrollY / totalScrollHeight) * 100;
            scrollProgress.style.width = `${percentage}%`;
        }
    });


    // ==========================================================================
    // 3. Interactive Quiz: "Is Crowd Therapy For You?"
    // ==========================================================================
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const quizCard = document.getElementById('quiz-card');
    const steps = Array.from(document.querySelectorAll('.quiz-step'));
    const optionsButtons = document.querySelectorAll('.quiz-option');
    
    // Quiz State Variables
    let currentStepIndex = 0;
    const userAnswers = [];

    // Quiz Result Configurations
    const resultOutcomes = {
        connection: {
            title: "You'd fit right in the circle.",
            badge: "Warm Connecter",
            badgeClass: "sage-bg",
            description: "You are exactly who we built this space for. You are seeking deeper, transparent human conversations that skip past professional resumes and small talk. Our structured prompts and gentle facilitator support will provide the perfect layout for you to share freely and connect genuinely."
        },
        quiet: {
            title: "Start by just listening — that's welcome too.",
            badge: "Deep Observer",
            badgeClass: "lavender-bg",
            description: "You do not have to speak to belong here. If you prefer to listen first, sip your tea, and take in the stories of others, you are 100% welcome. A massive part of peer support is realizing we aren't alone in our thoughts, which happens just as beautifully by listening."
        },
        curious: {
            title: "You already know what you need.",
            badge: "Mindful Seeker",
            badgeClass: "terracotta-bg",
            description: "Bring that curious energy to the circle. You are ready to break away from digital isolation and step into a room of understanding minds. Our small gatherings (~15 people) provide a structured, judgment-free ecosystem to explore real face-to-face friendships."
        }
    };

    // Transition between quiz steps
    function transitionToStep(nextStepIndex) {
        const currentStep = steps[currentStepIndex];
        const nextStep = steps[nextStepIndex];

        // Slide out current step
        currentStep.style.opacity = '0';
        currentStep.style.transform = 'translateX(-20px)';

        setTimeout(() => {
            currentStep.classList.remove('active');
            nextStep.classList.add('active');
            
            // Force redraw/reflow for smooth layout transition
            nextStep.offsetHeight; 

            // Slide in next step
            nextStep.style.opacity = '1';
            nextStep.style.transform = 'translateX(0)';
            currentStepIndex = nextStepIndex;
        }, 350);
    }

    // Start Quiz click
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', () => {
            transitionToStep(1);
        });
    }

    // Option Button selections
    optionsButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Prevent double-clicking options
            const currentOptionsContainer = button.parentElement;
            const siblings = currentOptionsContainer.querySelectorAll('.quiz-option');
            siblings.forEach(sib => sib.setAttribute('disabled', 'true'));

            // Record Answer
            const val = button.getAttribute('data-value');
            userAnswers.push(val);

            // Style selection temporarily
            button.style.backgroundColor = 'var(--color-terracotta-light)';
            button.style.borderColor = 'var(--color-terracotta)';

            // Advance to next step
            setTimeout(() => {
                const nextStepIndex = currentStepIndex + 1;
                
                if (nextStepIndex < steps.length - 1) {
                    transitionToStep(nextStepIndex);
                } else {
                    // It is the result step! Evaluate scores
                    calculateAndRenderResult();
                    transitionToStep(steps.length - 1);
                }
            }, 350);
        });
    });

    // Score calculation logic
    function calculateAndRenderResult() {
        // Count occurrences of values
        const counts = { connection: 0, quiet: 0, newPeople: 0, unsure: 0 };
        
        userAnswers.forEach(answer => {
            if (answer === 'connection' || answer === 'new-people') {
                counts.connection++;
            } else if (answer === 'quiet' || answer === 'listen') {
                counts.quiet++;
            } else {
                counts.unsure++;
            }
        });

        // Determine personality outcome
        let outcomeKey = 'curious';
        if (counts.connection >= counts.quiet && counts.connection >= counts.unsure) {
            outcomeKey = 'connection';
        } else if (counts.quiet >= counts.connection && counts.quiet >= counts.unsure) {
            outcomeKey = 'quiet';
        }

        const outcome = resultOutcomes[outcomeKey];

        // Render result content in HTML elements
        const badge = document.getElementById('result-badge-text');
        const title = document.getElementById('result-title');
        const description = document.getElementById('result-description');
        const hiddenInput = document.getElementById('hidden-personality-input');

        if (badge && title && description) {
            badge.innerText = outcome.badge;
            // Clear current classes and add new one
            badge.className = 'result-badge ' + outcome.badgeClass;
            title.innerText = outcome.title;
            description.innerText = outcome.description;
        }

        if (hiddenInput) {
            hiddenInput.value = outcomeKey;
        }
    }


    // ==========================================================================
    // 4. Waitlist Form Submissions (Simulated API + Success states)
    // ==========================================================================
    const waitlistForms = document.querySelectorAll('.waitlist-form');
    const toast = document.getElementById('success-toast');

    waitlistForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = form.querySelector('.waitlist-email-input');
            const submitBtn = form.querySelector('button[type="submit"]');
            
            if (!emailInput || !submitBtn) return;

            // Simple validation check
            const email = emailInput.value.trim();
            if (!email) return;

            // Loading state
            const originalButtonText = submitBtn.innerHTML;
            submitBtn.setAttribute('disabled', 'true');
            submitBtn.innerHTML = `
                <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: spin 0.8s linear infinite;">
                    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.2)"></circle>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor"></path>
                </svg> Saving...
            `;

            // CSS styling for spinner in script (fallback if styles missing)
            if (!document.getElementById('spinner-keyframes')) {
                const styleSheet = document.createElement("style");
                styleSheet.id = 'spinner-keyframes';
                styleSheet.innerText = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
                document.head.appendChild(styleSheet);
            }

            // Simulate server network latency (1.2 seconds)
            setTimeout(() => {
                // Success Toast
                showToastNotification();

                // Clear input
                emailInput.value = '';
                submitBtn.removeAttribute('disabled');
                submitBtn.innerHTML = originalButtonText;

                // Handle post-signup states depending on context
                const formType = form.getAttribute('data-form-type');
                
                if (formType === 'quiz') {
                    // Update Quiz result panel to show customized thank you
                    const resultContainer = document.getElementById('quiz-result');
                    if (resultContainer) {
                        resultContainer.innerHTML = `
                            <div class="quiz-result-header text-center" style="margin-bottom: 0;">
                                <span class="result-badge sage-bg" style="margin-bottom: 1.5rem;">Pre-Registered</span>
                                <h3 style="font-size: 1.85rem; margin-bottom: 1rem;">Spot saved successfully! 💛</h3>
                                <p style="color: var(--color-text-navy-light); font-size: 1.05rem; line-height: 1.6; max-width: 480px; margin: 0 auto;">
                                    We have saved your spot on the Bengaluru waitlist. We will reach out to you at <strong>${email}</strong> with date details and direct invitation links once our Indiranagar/Koramangala circle is scheduled.
                                </p>
                            </div>
                        `;
                    }
                } else if (formType === 'rsvp') {
                    // Update main RSVP container to clean success block
                    const formWrapper = form.parentElement;
                    if (formWrapper) {
                        formWrapper.innerHTML = `
                            <div class="text-center" style="padding: 2rem 0;">
                                <div style="font-size: 3rem; margin-bottom: 1rem;">💛</div>
                                <h3 style="margin-bottom: 0.75rem;">You're on the list!</h3>
                                <p style="font-size: 0.95rem; color: var(--color-text-navy-light);">We've saved your spot for the Bengaluru launch. Watch your email inbox at <strong>${email}</strong> for pricing information, dates, and facilitator details.</p>
                            </div>
                        `;
                    }
                }

            }, 1200);
        });
    });

    function showToastNotification() {
        if (!toast) return;
        toast.classList.add('show');
        
        // Auto hide toast after 4.5 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4500);
    }


    // ==========================================================================
    // 5. FAQ Accordion Panels Open/Close Toggle
    // ==========================================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        
        if (header) {
            header.addEventListener('click', () => {
                const isOpen = item.classList.contains('open');
                
                // Close all other items first for neatness
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('open');
                    otherItem.querySelector('.faq-header').setAttribute('aria-expanded', 'false');
                });
                
                // Toggle current state
                if (!isOpen) {
                    item.classList.add('open');
                    header.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });


    // ==========================================================================
    // 6. Scroll Reveal Animations (Intersection Observer)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    // Return early if no support for IntersectionObserver
    if (!('IntersectionObserver' in window)) {
        revealElements.forEach(el => el.classList.add('revealed'));
        return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animated entry class
                entry.target.classList.add('revealed');
                // Unobserve once animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,  // Element triggered when 12% is visible
        rootMargin: '0px 0px -40px 0px' // Offset trigger point slightly for cleaner reveals
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

});
