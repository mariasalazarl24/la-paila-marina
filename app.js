document.addEventListener("DOMContentLoaded", () => {
    // Navbar scroll effect
    const navbar = document.querySelector(".navbar");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(10, 25, 47, 0.95)";
            navbar.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.3)";
        } else {
            navbar.style.background = "rgba(10, 25, 47, 0.8)";
            navbar.style.boxShadow = "none";
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    // Observe elements
    const elementsToAnimate = document.querySelectorAll(".animate-up, .review-card, .menu-card");
    elementsToAnimate.forEach(el => {
        // add base class if not present
        if(!el.classList.contains("animate-up")) {
            el.classList.add("animate-up");
        }
        observer.observe(el);
    });
});
