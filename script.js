// ==============================================
// CLASS TASK 4: DOM Manipulation & JavaScript Effects
// ==============================================

// 1. DOM TRAVERSAL - Navigate and find elements
// =============================================

console.log("=== 1. DOM TRAVERSAL ===");

// Get parent element
const navElement = document.querySelector('.navbar');
console.log("Navbar parent:", navElement);

// Get children
const navItems = document.querySelectorAll('.nav-link');
console.log("Navigation items count:", navItems.length);

// Get siblings
const firstNav = navItems[0];
if (firstNav) {
    console.log("First nav sibling:", firstNav.nextElementSibling);
}

// Traverse from child to parent
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    const section = contactForm.closest('section');
    console.log("Contact form section:", section ? section.id : 'not found');
}

// 2. DOM MODIFICATION - Change content and attributes
// ===================================================

console.log("=== 2. DOM MODIFICATION ===");

// Modify text content
const mainTitle = document.querySelector('h1');
if (mainTitle) {
    const originalText = mainTitle.textContent;
    console.log("Original title:", originalText);
}

// Add new elements dynamically
function addWelcomeMessage() {
    const welcomeDiv = document.createElement('div');
    welcomeDiv.id = 'welcome-banner';
    welcomeDiv.className = 'alert alert-info alert-dismissible fade show';
    welcomeDiv.innerHTML = `
        <strong>Welcome!</strong> Explore our amazing travel destinations.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    const homeSection = document.getElementById('home');
    if (homeSection) {
        homeSection.insertBefore(welcomeDiv, homeSection.firstChild);
        console.log("Welcome message added");
    }
}

// Modify element attributes
function enhanceButtons() {
    const buttons = document.querySelectorAll('.btn-primary');
    buttons.forEach((btn, index) => {
        btn.setAttribute('data-index', index);
        btn.title = `Button ${index + 1}`;
        console.log(`Enhanced button ${index + 1}`);
    });
}

// Remove elements
function removeOldElements() {
    const oldBanners = document.querySelectorAll('.old-banner');
    oldBanners.forEach(banner => {
        banner.remove();
    });
}

// 3. DOM ATTRIBUTE MANIPULATION
// =============================

console.log("=== 3. DOM ATTRIBUTE MANIPULATION ===");

function manipulateAttributes() {
    // Get and set attributes
    const tables = document.querySelectorAll('table');
    tables.forEach((table, index) => {
        table.setAttribute('data-table-id', index + 1);
        table.classList.add('data-table');

        // Modify specific attributes
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach((row, rowIndex) => {
            row.setAttribute('data-row', rowIndex + 1);
            row.classList.toggle('highlight-row', rowIndex % 2 === 0);
        });
    });
    console.log("Table attributes modified");
}

// 4. CSS MANIPULATION & COLOR CHANGES
// ====================================

console.log("=== 4. CSS MANIPULATION (COLOR) ===");

function initColorEffects() {
    // Change colors on button hover
    const allButtons = document.querySelectorAll('.btn');
    allButtons.forEach(button => {
        const originalBg = button.style.backgroundColor;

        button.addEventListener('mouseover', function() {
            console.log("Button hovered");
            this.style.opacity = '0.8';
        });

        button.addEventListener('mouseout', function() {
            this.style.opacity = '1';
        });
    });

    // Color cards based on position
    const cards = document.querySelectorAll('.card');
    const colors = ['#e3f2fd', '#f3e5f5', '#e8f5e9'];
    cards.forEach((card, index) => {
        card.style.borderLeft = `4px solid ${colors[index % colors.length]}`;
    });

    // Change section background colors dynamically
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.setAttribute('data-section-number', index + 1);
    });
}

// 5. JAVASCRIPT EFFECTS & ANIMATIONS
// ===================================

console.log("=== 5. JAVASCRIPT EFFECTS ===");

function initAnimations() {
    // Fade in effect on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'slideInUp 0.6s ease-out';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });

    // Bounce effect on buttons
    const buttons = document.querySelectorAll('.btn-lg');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (e.target.textContent !== 'Submit') {
                this.style.animation = 'bounce 0.6s ease-in-out';
                setTimeout(() => {
                    this.style.animation = '';
                }, 600);
            }
        });
    });
}

// 6. HTML EVENTS HANDLING
// =======================

console.log("=== 6. HTML EVENTS ===");

function initEventHandlers() {
    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log("Form submitted!");

            // Get form data
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                destination: formData.get('destination'),
                experience: formData.get('experience'),
                timestamp: new Date().toISOString()
            };

            console.log("Form data:", data);

            // Show success message
            showAlert('success', 'Form submitted successfully! We will contact you soon.');
            contactForm.reset();
        });
    }

    // Table row click event
    const tableRows = document.querySelectorAll('table tbody tr');
    tableRows.forEach((row, index) => {
        row.addEventListener('click', function() {
            console.log(`Row ${index + 1} clicked:`, this.textContent);
            // Highlight the row
            tableRows.forEach(r => r.classList.remove('row-selected'));
            this.classList.add('row-selected');
        });
    });

    // Nav link click events
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            console.log("Navigating to:", href);
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Keyboard events
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            console.log("Escape key pressed");
        }
    });

    // Window resize event
    window.addEventListener('resize', function() {
        console.log("Window resized to:", window.innerWidth, "x", window.innerHeight);
    });
}

// Helper function to show alerts
function showAlert(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.insertBefore(alertDiv, contactSection.firstChild);
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}

// Add CSS animations
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes bounce {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-10px);
            }
        }

        .row-selected {
            background-color: #fff3cd !important;
            font-weight: bold;
        }

        .highlight-row {
            background-color: #f0f0f0;
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log("=== Application Initialized ===");

    addAnimationStyles();
    addWelcomeMessage();
    enhanceButtons();
    manipulateAttributes();
    initColorEffects();
    initAnimations();
    initEventHandlers();

    console.log("All features loaded and ready!");
});
