document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       DYNAMIC HEADER SCROLL & LINK TRACKER
       ========================================================================== */
    const navbar = document.querySelector(".navbar-header");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        // Handle navbar visual scale down
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Active Link Indicator Toggle on Scroll
        let current = "";
        const sections = document.querySelectorAll("section");
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop;
            const sectionHeight = sec.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                current = sec.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

    /* ==========================================================================
       RESPONSIVE MOBILE HAMBURGER MENU
       ========================================================================== */
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");

    mobileToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        mobileToggle.classList.toggle("active");
        
        // Animating hamburger bars into close X symbol
        const bars = mobileToggle.querySelectorAll(".bar");
        if(mobileToggle.classList.contains("active")) {
            bars[0].style.transform = "rotate(45deg) translate(5px, 6px)";
            bars[1].style.opacity = "0";
            bars[2].style.transform = "rotate(-45deg) translate(5px, -6px)";
        } else {
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        }
    });

    // Automatically close panel upon selecting menu link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            mobileToggle.classList.remove("active");
            const bars = mobileToggle.querySelectorAll(".bar");
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        });
    });

    /* ==========================================================================
       SWIPER.JS TESTIMONIALS SLIDER CONFIG
       ========================================================================== */
    const testimonialSwiper = new Swiper('.testimonials-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1100: {
                slidesPerView: 3,
            }
        }
    });

    /* ==========================================================================
       GSAP + SCROLLTRIGGER PROFESSIONAL MOTION EFFECTS
       ========================================================================== */
    gsap.registerPlugin(ScrollTrigger);

    // Fade-in entry for Hero text components
    gsap.from(".hero-content .badge-pill", { y: -30, opacity: 0, duration: 0.8, ease: "power2.out" });
    gsap.from(".hero-title", { y: 40, opacity: 0, duration: 1, delay: 0.2, ease: "power3.out" });
    gsap.from(".hero-subtitle", { y: 30, opacity: 0, duration: 0.8, delay: 0.4, ease: "power2.out" });
    gsap.from(".hero-cta", { y: 30, opacity: 0, duration: 0.8, delay: 0.6, ease: "power2.out" });
    gsap.from(".hero-trust-metrics", { y: 20, opacity: 0, duration: 0.8, delay: 0.8, ease: "power2.out" });

    // Entrance for Hero Image & its floating badges
    gsap.from(".hero-main-img", { scale: 0.9, opacity: 0, duration: 1.2, delay: 0.3, ease: "power3.out" });
    gsap.from(".floating-card", { scale: 0.7, opacity: 0, duration: 1, delay: 0.7, ease: "back.out(1.5)", stagger: 0.25 });

    // Scroll trigger animations for general sections
    const fadeSections = document.querySelectorAll("section");
    fadeSections.forEach(sec => {
        if(sec.id !== "home") {
            gsap.from(sec.querySelector(".container"), {
                scrollTrigger: {
                    trigger: sec,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            });
        }
    });

    // Statistics Counter Engine
    const statsSection = document.querySelector(".about-section");
    if(statsSection) {
        ScrollTrigger.create({
            trigger: statsSection,
            start: "top 75%",
            onEnter: () => {
                const statNums = document.querySelectorAll(".stat-num");
                statNums.forEach(num => {
                    const target = parseInt(num.getAttribute("data-val"));
                    let count = 0;
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16);
                    
                    const interval = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            num.innerText = target + (target === 15 ? "" : "+");
                            clearInterval(interval);
                        } else {
                            num.innerText = Math.floor(count);
                        }
                    }, 16);
                });
            }
        });
    }

    /* ==========================================================================
       INTERACTIVE FORMS HANDLING & MODAL DIALOGUES
       ========================================================================== */
    const appointmentForm = document.getElementById("appointmentForm");
    const contactForm = document.getElementById("contactForm");
    const successModal = document.getElementById("success-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalMsg = document.getElementById("modal-msg");

    // Appointment form submission
    if(appointmentForm) {
        appointmentForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Collect Form Values for dynamic modal display
            const name = document.getElementById("appt-name").value;
            const dept = document.getElementById("appt-dept").value;
            const date = document.getElementById("appt-date").value;
            
            const submitBtn = appointmentForm.querySelector("button[type='submit']");
            const originalText = submitBtn.innerHTML;
            
            // Simulating API Submission state change
            submitBtn.disabled = true;
            submitBtn.innerHTML = `Scheduling... <i class="fa-solid fa-circle-notch fa-spin"></i>`;
            
            setTimeout(() => {
                // Return button to default
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Set Success message parameters
                modalMsg.innerHTML = `Thank you, <strong>${name}</strong>. Your appointment in our <strong>${dept}</strong> department on <strong>${date}</strong> is successfully locked into our schedules. Our reception coordinator will follow up on your mobile line shortly.`;
                successModal.classList.add("open");
                
                appointmentForm.reset();
            }, 1200);
        });
    }

    // Contact form submission
    if(contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const name = document.getElementById("contact-name").value;
            const email = document.getElementById("contact-email").value;
            const submitBtn = contactForm.querySelector("button[type='submit']");
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = `Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>`;
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                modalMsg.innerHTML = `Hello, <strong>${name}</strong>. Your medical inquiry request file has been logged successfully. A corresponding medical director will contact you via email at <strong>${email}</strong> inside one business day.`;
                successModal.classList.add("open");
                
                contactForm.reset();
            }, 1200);
        });
    }

    // Modal Close Trigger
    if(modalCloseBtn) {
        modalCloseBtn.addEventListener("click", () => {
            successModal.classList.remove("open");
        });
    }

    // Close Modal on clicking dark transparent background overlay
    successModal.addEventListener("click", (e) => {
        if(e.target === successModal) {
            successModal.classList.remove("open");
        }
    });
});