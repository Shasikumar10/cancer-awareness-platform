/* ========================================
   MODERN PROFESSIONAL JAVASCRIPT
   Cancer Awareness & Donation Platform
   Currency: Indian Rupees (₹)
   ======================================== */

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
const navbar = document.querySelector('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
}, { passive: true });

// ========================================
// SMOOTH SCROLL FOR NAVIGATION
// ========================================
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update active state
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// ========================================
// COUNTER ANIMATION FOR STATS
// ========================================
function animateCounter(element, start, end, duration, isRupee = false, decimals = 0) {
    const startTime = performance.now();
    const range = end - start;
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = start + (range * easeOut);
        
        if (isRupee) {
            element.textContent = '₹' + Math.floor(current).toLocaleString('en-IN');
        } else {
            element.textContent = Math.floor(current).toLocaleString('en-IN');
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            if (isRupee) {
                element.textContent = '₹' + end.toLocaleString('en-IN');
            } else {
                element.textContent = end.toLocaleString('en-IN') + (decimals > 0 ? '+' : '');
            }
        }
    }
    
    requestAnimationFrame(update);
}

// Animate stats when they come into view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            
            const statNumber = entry.target.querySelector('.stat-number');
            const targetValue = parseInt(statNumber.getAttribute('data-target'));
            const isRupee = statNumber.hasAttribute('data-rupee');
            
            animateCounter(statNumber, 0, targetValue, 2000, isRupee);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

// ========================================
// DASHBOARD DATA & ANIMATIONS
// ========================================
const dashboardData = {
    totalDonations: 3250000,    // ₹32,50,000
    totalDonors: 1547,
    avgDonation: 2100,          // ₹2,100
    monthlyGoal: 5000000        // ₹50,00,000
};

// Animate dashboard cards
function animateDashboardCards() {
    const totalDonationsEl = document.querySelector('.total-donations .card-value');
    const totalDonorsEl = document.querySelector('.total-donors .card-value');
    const avgDonationEl = document.querySelector('.avg-donation .card-value');
    const monthlyGoalEl = document.querySelector('.monthly-goal .card-value');
    
    if (totalDonationsEl) {
        animateCounter(totalDonationsEl, 0, dashboardData.totalDonations, 2500, true);
    }
    if (totalDonorsEl) {
        animateCounter(totalDonorsEl, 0, dashboardData.totalDonors, 2000);
    }
    if (avgDonationEl) {
        animateCounter(avgDonationEl, 0, dashboardData.avgDonation, 2000, true);
    }
    if (monthlyGoalEl) {
        const progress = Math.round((dashboardData.totalDonations / dashboardData.monthlyGoal) * 100);
        monthlyGoalEl.textContent = progress + '%';
    }
}

// Observe dashboard section
const dashboardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            animateDashboardCards();
        }
    });
}, observerOptions);

const dashboardSection = document.querySelector('.dashboard-section');
if (dashboardSection) {
    dashboardObserver.observe(dashboardSection);
}

// ========================================
// CHART.JS - DONATION TRENDS
// ========================================
const ctx = document.getElementById('donationChart');
if (ctx) {
    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Monthly Donations (₹)',
            data: [180000, 250000, 320000, 280000, 350000, 420000, 380000, 450000, 520000, 480000, 550000, 620000],
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8,
            pointBackgroundColor: '#6366f1',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#6366f1',
            pointHoverBorderWidth: 3
        }]
    };

    const config = {
        type: 'line',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 13,
                            weight: '600'
                        },
                        color: '#334155',
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    titleFont: {
                        family: "'Poppins', sans-serif",
                        size: 14,
                        weight: '600'
                    },
                    bodyFont: {
                        family: "'Poppins', sans-serif",
                        size: 13
                    },
                    padding: 16,
                    cornerRadius: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return ' ₹' + context.parsed.y.toLocaleString('en-IN');
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 12
                        },
                        color: '#64748b',
                        callback: function(value) {
                            return '₹' + (value / 1000) + 'K';
                        },
                        padding: 12
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 12,
                            weight: '500'
                        },
                        color: '#64748b',
                        padding: 12
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    };

    new Chart(ctx, config);
}

// ========================================
// RECENT DONORS TABLE
// ========================================
const donors = [
    { name: 'Rajesh Kumar', amount: 15000, date: '2 Dec 2025' },
    { name: 'Priya Sharma', amount: 8500, date: '3 Dec 2025' },
    { name: 'Amit Patel', amount: 25000, date: '4 Dec 2025' },
    { name: 'Sneha Reddy', amount: 12000, date: '5 Dec 2025' },
    { name: 'Vikram Singh', amount: 18000, date: '5 Dec 2025' },
    { name: 'Anjali Mehta', amount: 7500, date: '6 Dec 2025' },
    { name: 'Arjun Iyer', amount: 20000, date: '6 Dec 2025' },
    { name: 'Kavita Desai', amount: 9500, date: '7 Dec 2025' }
];

const donorsTableBody = document.querySelector('.donors-table tbody');
if (donorsTableBody) {
    donorsTableBody.innerHTML = donors.map(donor => `
        <tr>
            <td class="donor-name">${donor.name}</td>
            <td class="donor-amount">₹${donor.amount.toLocaleString('en-IN')}</td>
            <td>${donor.date}</td>
        </tr>
    `).join('');
}

// ========================================
// INSPIRATIONAL QUOTES API
// ========================================
const quotesContainer = document.querySelector('.quotes-container');

async function fetchQuotes() {
    const loadingCards = `
        <div class="quote-card loading">
            <div class="loader"></div>
            <p style="margin-top: 1rem; color: var(--text-light);">Loading inspiring quotes...</p>
        </div>
        <div class="quote-card loading">
            <div class="loader"></div>
            <p style="margin-top: 1rem; color: var(--text-light);">Loading inspiring quotes...</p>
        </div>
        <div class="quote-card loading">
            <div class="loader"></div>
            <p style="margin-top: 1rem; color: var(--text-light);">Loading inspiring quotes...</p>
        </div>
    `;
    
    if (quotesContainer) {
        quotesContainer.innerHTML = loadingCards;
    }
    
    try {
        const response = await fetch('https://zenquotes.io/api/quotes');
        const quotes = await response.json();
        
        // Display first 3 quotes
        const selectedQuotes = quotes.slice(0, 3);
        
        if (quotesContainer) {
            quotesContainer.innerHTML = selectedQuotes.map(quote => `
                <div class="quote-card scroll-reveal">
                    <p class="quote-text">${quote.q}</p>
                    <p class="quote-author">— ${quote.a}</p>
                </div>
            `).join('');
            
            // Reinitialize scroll reveal for new quotes
            initScrollReveal();
        }
    } catch (error) {
        console.error('Error fetching quotes:', error);
        
        // Fallback quotes
        const fallbackQuotes = [
            { q: "The best way to find yourself is to lose yourself in the service of others.", a: "Mahatma Gandhi" },
            { q: "We make a living by what we get, but we make a life by what we give.", a: "Winston Churchill" },
            { q: "No one has ever become poor by giving.", a: "Anne Frank" }
        ];
        
        if (quotesContainer) {
            quotesContainer.innerHTML = fallbackQuotes.map(quote => `
                <div class="quote-card scroll-reveal">
                    <p class="quote-text">${quote.q}</p>
                    <p class="quote-author">— ${quote.a}</p>
                </div>
            `).join('');
            
            initScrollReveal();
        }
    }
}

// Load quotes when page loads
document.addEventListener('DOMContentLoaded', fetchQuotes);

// ========================================
// CONTACT FORM VALIDATION
// ========================================
const contactForm = document.querySelector('.contact-form');
const successMessage = document.querySelector('.success-message');

if (contactForm) {
    const formInputs = {
        name: contactForm.querySelector('input[name="name"]'),
        email: contactForm.querySelector('input[name="email"]'),
        phone: contactForm.querySelector('input[name="phone"]'),
        subject: contactForm.querySelector('select[name="subject"]'),
        message: contactForm.querySelector('textarea[name="message"]')
    };

    // Real-time validation
    Object.values(formInputs).forEach(input => {
        if (input) {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => {
                if (input.parentElement.classList.contains('error')) {
                    validateField(input);
                }
            });
        }
    });

    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        let isValid = true;
        Object.values(formInputs).forEach(input => {
            if (input && !validateField(input)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                
                // Show success message
                if (successMessage) {
                    successMessage.classList.add('show');
                    contactForm.reset();
                    
                    setTimeout(() => {
                        successMessage.classList.remove('show');
                    }, 5000);
                }
            }, 2000);
        }
    });
}

function validateField(field) {
    const formGroup = field.parentElement;
    const errorMessage = formGroup.querySelector('.error-message');
    let isValid = true;
    let message = '';
    
    // Name validation
    if (field.name === 'name') {
        if (field.value.trim() === '') {
            isValid = false;
            message = 'Name is required';
        } else if (field.value.trim().length < 3) {
            isValid = false;
            message = 'Name must be at least 3 characters';
        }
    }
    
    // Email validation
    if (field.name === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (field.value.trim() === '') {
            isValid = false;
            message = 'Email is required';
        } else if (!emailRegex.test(field.value)) {
            isValid = false;
            message = 'Please enter a valid email';
        }
    }
    
    // Phone validation
    if (field.name === 'phone') {
        const phoneRegex = /^[6-9]\d{9}$/;
        if (field.value.trim() === '') {
            isValid = false;
            message = 'Phone number is required';
        } else if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
            isValid = false;
            message = 'Please enter a valid 10-digit Indian phone number';
        }
    }
    
    // Subject validation
    if (field.name === 'subject') {
        if (field.value === '') {
            isValid = false;
            message = 'Please select a subject';
        }
    }
    
    // Message validation
    if (field.name === 'message') {
        if (field.value.trim() === '') {
            isValid = false;
            message = 'Message is required';
        } else if (field.value.trim().length < 10) {
            isValid = false;
            message = 'Message must be at least 10 characters';
        }
    }
    
    if (!isValid) {
        formGroup.classList.add('error');
        if (errorMessage) {
            errorMessage.textContent = message;
        }
    } else {
        formGroup.classList.remove('error');
    }
    
    return isValid;
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================
function initScrollReveal() {
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 50); // Stagger animation
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach(el => {
        revealObserver.observe(el);
    });
    
    // Stagger dashboard cards
    document.querySelectorAll('.dashboard-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
}

// Initialize scroll reveal on page load
document.addEventListener('DOMContentLoaded', initScrollReveal);

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}, { passive: true });

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// PARALLAX EFFECT FOR HERO
// ========================================
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
}, { passive: true });

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================
// Preload critical images
window.addEventListener('load', () => {
    const criticalImages = document.querySelectorAll('img[loading="lazy"]');
    criticalImages.forEach(img => {
        img.loading = 'eager';
    });
});

console.log('%c🎗️ Cancer Awareness & Donation Platform', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c✨ Modern Professional Design - 2025', 'color: #0ea5e9; font-size: 14px;');
console.log('%c💰 All amounts in Indian Rupees (₹)', 'color: #10b981; font-size: 14px;');