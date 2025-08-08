// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const themeToggle = document.getElementById('themeToggle');
const filterTabs = document.querySelectorAll('.filter-tab');
const blogGrid = document.getElementById('blogGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const newsletterForm = document.getElementById('newsletterForm');
const contactForm = document.getElementById('contactForm');

// Mobile Navigation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Search Functionality
searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    searchInput.focus();
});

closeSearch.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
});

// Close search on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    }
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    // Simulate search results
    const posts = document.querySelectorAll('.blog-post');
    const results = Array.from(posts).filter(post => {
        const title = post.querySelector('.post-title a').textContent.toLowerCase();
        const excerpt = post.querySelector('.post-excerpt').textContent.toLowerCase();
        const category = post.querySelector('.post-category').textContent.toLowerCase();
        
        return title.includes(query) || excerpt.includes(query) || category.includes(query);
    });
    
    displaySearchResults(results, query);
});

function displaySearchResults(results, query) {
    if (results.length === 0) {
        searchResults.innerHTML = '<p style="color: #666; text-align: center; padding: 1rem;">No results found for "' + query + '"</p>';
        return;
    }
    
    const resultsHTML = results.slice(0, 5).map(post => {
        const title = post.querySelector('.post-title a').textContent;
        const excerpt = post.querySelector('.post-excerpt').textContent;
        const category = post.querySelector('.post-category').textContent;
        const link = post.querySelector('.post-title a').href;
        
        return `
            <div style="padding: 1rem; border-bottom: 1px solid #f0f0f0;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <span style="background: #666; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem;">${category}</span>
                    <a href="${link}" style="color: #666; text-decoration: none; font-size: 0.8rem;">Read more →</a>
                </div>
                <h4 style="margin: 0 0 0.5rem 0; color: #333;">
                    <a href="${link}" style="color: inherit; text-decoration: none;">${title}</a>
                </h4>
                <p style="color: #666; font-size: 0.9rem; margin: 0; line-height: 1.4;">${excerpt.substring(0, 100)}...</p>
            </div>
        `;
    }).join('');
    
    searchResults.innerHTML = resultsHTML;
}

// Theme Toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const icon = themeToggle.querySelector('i');
    
    if (document.body.classList.contains('dark-theme')) {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    } else {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    }
});

// Load saved theme
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.querySelector('i').className = 'fas fa-sun';
    }
});

// Blog Filtering
filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        filterTabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');
        
        const category = tab.dataset.category;
        filterPosts(category);
    });
});

function filterPosts(category) {
    const posts = document.querySelectorAll('.blog-post');
    
    posts.forEach(post => {
        if (category === 'all' || post.dataset.category === category) {
            post.style.display = 'block';
            post.style.animation = 'fadeIn 0.5s ease-in-out';
        } else {
            post.style.display = 'none';
        }
    });
}

// Load More Posts
let currentPage = 1;
const postsPerPage = 3;

loadMoreBtn.addEventListener('click', () => {
    currentPage++;
    loadMorePosts();
});

function loadMorePosts() {
    // Simulate loading more posts
    const newPosts = [
        {
            title: 'The Psychology of Color in Design',
            excerpt: 'Understanding how colors affect human psychology and behavior in design applications.',
            category: 'Creativity',
            date: 'December 1, 2024',
            readTime: '6 min read',
            author: 'Sarah Wilson',
            authorImg: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
            image: 'https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            likes: 98,
            comments: 7
        },
        {
            title: 'Building Scalable Systems',
            excerpt: 'Best practices for designing and implementing scalable software systems.',
            category: 'Technology',
            date: 'November 28, 2024',
            readTime: '9 min read',
            author: 'John Doe',
            authorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            likes: 167,
            comments: 14
        },
        {
            title: 'Digital Minimalism: A Guide',
            excerpt: 'How to declutter your digital life and focus on what truly matters.',
            category: 'Lifestyle',
            date: 'November 25, 2024',
            readTime: '5 min read',
            author: 'Jane Smith',
            authorImg: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            likes: 145,
            comments: 11
        }
    ];
    
    newPosts.forEach(post => {
        const postElement = createPostElement(post);
        blogGrid.appendChild(postElement);
    });
    
    // Hide load more button if no more posts
    if (currentPage >= 3) {
        loadMoreBtn.style.display = 'none';
    }
}

function createPostElement(post) {
    const article = document.createElement('article');
    article.className = 'blog-post';
    article.dataset.category = post.category.toLowerCase();
    
    article.innerHTML = `
        <div class="post-image">
            <img src="${post.image}" alt="${post.title}">
            <div class="post-category">${post.category}</div>
        </div>
        <div class="post-content">
            <div class="post-meta">
                <span class="post-date">${post.date}</span>
                <span class="post-read-time">${post.readTime}</span>
            </div>
            <h3 class="post-title">
                <a href="post.html">${post.title}</a>
            </h3>
            <p class="post-excerpt">${post.excerpt}</p>
            <div class="post-footer">
                <div class="post-author">
                    <img src="${post.authorImg}" alt="${post.author}">
                    <span>By ${post.author}</span>
                </div>
                <div class="post-stats">
                    <span><i class="fas fa-heart"></i> ${post.likes}</span>
                    <span><i class="fas fa-comment"></i> ${post.comments}</span>
                </div>
            </div>
        </div>
    `;
    
    return article;
}

// Newsletter Form
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    // Simulate form submission
    showNotification('Thank you for subscribing! You\'ll receive our latest updates soon.', 'success');
    newsletterForm.reset();
});

// Contact Form
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name') || contactForm.querySelector('input[type="text"]').value;
    const email = formData.get('email') || contactForm.querySelector('input[type="email"]').value;
    const subject = formData.get('subject') || contactForm.querySelectorAll('input[type="text"]')[1].value;
    const message = formData.get('message') || contactForm.querySelector('textarea').value;
    
    // Basic validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    contactForm.reset();
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#666' : type === 'error' ? '#e74c3c' : '#666'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-size: 0.9rem;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.blog-post, .sidebar-widget');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .blog-post {
        animation: fadeIn 0.6s ease-out;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 1rem;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    
    /* Dark theme styles */
    body.dark-theme {
        background: #1a1a1a;
        color: #e0e0e0;
    }
    
    body.dark-theme .navbar {
        background: rgba(26, 26, 26, 0.95);
        border-bottom-color: #333;
    }
    
    body.dark-theme .nav-logo h2 {
        color: #e0e0e0;
    }
    
    body.dark-theme .nav-link {
        color: #b0b0b0;
    }
    
    body.dark-theme .nav-link:hover {
        color: #e0e0e0;
    }
    
    body.dark-theme .search-btn,
    body.dark-theme .theme-toggle {
        color: #b0b0b0;
    }
    
    body.dark-theme .search-btn:hover,
    body.dark-theme .theme-toggle:hover {
        background: #333;
        color: #e0e0e0;
    }
    
    body.dark-theme .bar {
        background-color: #b0b0b0;
    }
    
    body.dark-theme .hero {
        background: #222;
        border-bottom-color: #333;
    }
    
    body.dark-theme .hero-title {
        color: #e0e0e0;
    }
    
    body.dark-theme .hero-subtitle {
        color: #b0b0b0;
    }
    
    body.dark-theme .hero-description {
        color: #999;
    }
    
    body.dark-theme .btn-secondary {
        color: #b0b0b0;
        border-color: #555;
    }
    
    body.dark-theme .btn-secondary:hover {
        background: #333;
        border-color: #666;
    }
    
    body.dark-theme .blog-post {
        background: #222;
        border-color: #333;
    }
    
    body.dark-theme .post-title a {
        color: #e0e0e0;
    }
    
    body.dark-theme .post-title a:hover {
        color: #b0b0b0;
    }
    
    body.dark-theme .post-excerpt {
        color: #b0b0b0;
    }
    
    body.dark-theme .sidebar-widget {
        background: #222;
        border-color: #333;
    }
    
    body.dark-theme .sidebar-widget h3 {
        color: #e0e0e0;
    }
    
    body.dark-theme .newsletter-widget p {
        color: #b0b0b0;
    }
    
    body.dark-theme .newsletter-form input {
        background: #333;
        border-color: #555;
        color: #e0e0e0;
    }
    
    body.dark-theme .newsletter-form input:focus {
        border-color: #666;
    }
    
    body.dark-theme .popular-post-content h4 a {
        color: #e0e0e0;
    }
    
    body.dark-theme .popular-post-content h4 a:hover {
        color: #b0b0b0;
    }
    
    body.dark-theme .categories-list a {
        color: #b0b0b0;
    }
    
    body.dark-theme .categories-list a:hover {
        color: #e0e0e0;
    }
    
    body.dark-theme .tag {
        background: #333;
        color: #b0b0b0;
    }
    
    body.dark-theme .tag:hover {
        background: #555;
        color: #e0e0e0;
    }
    
    body.dark-theme .about-section {
        background: #222;
        border-top-color: #333;
    }
    
    body.dark-theme .about-text h2 {
        color: #e0e0e0;
    }
    
    body.dark-theme .about-text p {
        color: #b0b0b0;
    }
    
    body.dark-theme .stat h3 {
        color: #e0e0e0;
    }
    
    body.dark-theme .stat p {
        color: #999;
    }
    
    body.dark-theme .contact-section {
        background: #1a1a1a;
    }
    
    body.dark-theme .contact-section h2 {
        color: #e0e0e0;
    }
    
    body.dark-theme .contact-info h3 {
        color: #e0e0e0;
    }
    
    body.dark-theme .contact-info p {
        color: #b0b0b0;
    }
    
    body.dark-theme .contact-method {
        color: #b0b0b0;
    }
    
    body.dark-theme .contact-form {
        background: #222;
        border-color: #333;
    }
    
    body.dark-theme .form-group input,
    body.dark-theme .form-group textarea {
        background: #333;
        border-color: #555;
        color: #e0e0e0;
    }
    
    body.dark-theme .form-group input:focus,
    body.dark-theme .form-group textarea:focus {
        border-color: #666;
    }
`;
document.head.appendChild(style);
