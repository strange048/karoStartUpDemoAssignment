// Wait for the page to fully load before triggering scripts
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Initialize AOS Scroll Animations
    AOS.init({ 
        duration: 1000,   // Makes animations slightly smoother
        once: true,       // Animations only happen once when scrolling down
        offset: 50        // Triggers animation slightly earlier
    });

    // 2. Professional Toast Interaction Logic
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');
    let toastTimeout;

    function triggerInteraction(msg) {
        // Clear existing timeout if clicking quickly
        clearTimeout(toastTimeout);
        
        toastText.innerHTML = `Action Logged: <b>${msg}</b>`;
        toast.classList.add('active');
        
        // Hide toast after 3 seconds
        toastTimeout = setTimeout(() => { 
            toast.classList.remove('active'); 
        }, 3000);
    }

    // Attach toast alert to all CTA buttons
    document.querySelectorAll('.interaction-trigger').forEach(btn => {
        btn.addEventListener('click', function() {
            triggerInteraction(this.getAttribute('data-action'));
        });
    });

    // Attach toast alert to navigation links
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', function() {
            triggerInteraction(`Navigating to ${this.innerText}`);
        });
    });

});