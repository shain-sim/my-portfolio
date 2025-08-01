// Theme and Language functionality
document.addEventListener('DOMContentLoaded', function() {
    const languageButtons = document.querySelectorAll('.lang-btn');
    const elementsWithData = document.querySelectorAll('[data-en], [data-ko], [data-ja]');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Set initial language (English)
    let currentLanguage = 'en';
    
    // Theme management
    function initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }
    
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }
    
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    }
    
    // Initialize theme
    initTheme();
    
    // Add theme toggle event listener
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Function to update text content based on selected language
    function updateLanguage(lang) {
        currentLanguage = lang;
        
        elementsWithData.forEach(element => {
            const dataAttribute = `data-${lang}`;
            if (element.hasAttribute(dataAttribute)) {
                const newText = element.getAttribute(dataAttribute);
                
                // Handle intro text with paragraphs
                if (element.classList.contains('intro-text')) {
                    const paragraphs = newText.split('\n\n');
                    const paragraphElements = element.querySelectorAll('.intro-paragraph');
                    
                    paragraphs.forEach((paragraph, index) => {
                        if (paragraphElements[index]) {
                            paragraphElements[index].textContent = paragraph.trim();
                        }
                    });
                } else {
                    element.textContent = newText;
                }
            }
        });
        
        // Update active button state
        languageButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            }
        });
    }
    
    // Add click event listeners to language buttons
    languageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const selectedLang = this.getAttribute('data-lang');
            updateLanguage(selectedLang);
        });
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.experience-card, .about-content, .contact-content');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // Social media links functionality
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add your actual social media URLs here
            const linkType = this.querySelector('span').textContent.toLowerCase();
            
            // Example URLs - replace with your actual URLs
            const urls = {
                'instagram': 'https://www.instagram.com/gogo._.t/',
                'youtube': 'https://www.youtube.com/@BeeBee_Diary',
                'notion': 'https://your-notion-page.notion.site',
                'github': 'https://github.com/yourusername',
                'naver blog': 'https://blog.naver.com/raonruka'
            };
            
            if (urls[linkType]) {
                window.open(urls[linkType], '_blank');
            } else if (linkType.includes('naver')) {
                // Handle Naver Blog link specifically
                window.open('https://blog.naver.com/raonruka', '_blank');
            }
        });
    });
    
    // Email copy functionality
    const emailElement = document.querySelector('.contact-item span');
    if (emailElement) {
        emailElement.addEventListener('click', function() {
            const email = this.textContent;
            navigator.clipboard.writeText(email).then(function() {
                // Show a temporary success message
                const originalText = emailElement.textContent;
                emailElement.textContent = 'Email copied!';
                emailElement.style.color = '#4CAF50';
                
                setTimeout(() => {
                    emailElement.textContent = originalText;
                    emailElement.style.color = '#333';
                }, 2000);
            });
        });
        
        // Add cursor pointer to indicate it's clickable
        emailElement.style.cursor = 'pointer';
        emailElement.title = 'Click to copy email';
    }
    
    // Mobile menu functionality (if needed in the future)
    function initMobileMenu() {
        const mobileMenuButton = document.querySelector('.mobile-menu-btn');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileMenuButton && navMenu) {
            mobileMenuButton.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                this.classList.toggle('active');
            });
        }
    }
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// Utility function to debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization for scroll events
const optimizedScrollHandler = debounce(function() {
    // Scroll event handling code here if needed
}, 10);

window.addEventListener('scroll', optimizedScrollHandler); 