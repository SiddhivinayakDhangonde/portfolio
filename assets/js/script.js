// DOM Elements

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize your JavaScript functionality here
});

// Functions
function init() {
    // Add your initialization code here
}

// Utility Functions
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});