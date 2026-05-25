const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const overlayMenu = document.getElementById('overlayMenu');

function openMobileMenu() {
    if (mobileMenu) {
        mobileMenu.classList.add('open');
        overlayMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeMobileMenu() {
    if (mobileMenu) {
        mobileMenu.classList.remove('open');
        overlayMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

if (hamburger) {
    hamburger.addEventListener('click', openMobileMenu);
}
if (closeMenu) {
    closeMenu.addEventListener('click', closeMobileMenu);
}
if (overlayMenu) {
    overlayMenu.addEventListener('click', closeMobileMenu);
}

document.querySelectorAll('.mobile-menu-links a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
        closeMobileMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 992 && mobileMenu && mobileMenu.classList.contains('open')) {
        closeMobileMenu();
    }
});
const elementsToAnimate = [
    '.path-section',
    '.featured-gallery',
    '.car-card',
    '.filter-btn',
    '.dropdown-btn'
];

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

elementsToAnimate.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => observer.observe(el));
});

document.querySelectorAll('.icons i').forEach(icon => {
    icon.addEventListener('click', function() {
        this.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('✨ Welcome to the future of automotive excellence! ✨');
    });
});
const getStarted = document.querySelector('.btn-get-started');
if (getStarted) {
    getStarted.addEventListener('click', () => {
        const carsSection = document.querySelector('.cars-section');
        if (carsSection) {
            carsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// ==========  Explore More ==========
const exploreBtn = document.querySelector('.explore-btn');
if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        showToast('🚀 More exclusive models are loading... Stay tuned!');
    });
}

window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

const carImage = document.querySelector('.centered-car');
const heroSplit = document.querySelector('.hero-split');

if (carImage && heroSplit) {
    const observerCar = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                carImage.classList.add('visible');
                setTimeout(() => {
                    carImage.classList.add('float');
                }, 1000);
                observerCar.unobserve(heroSplit);
            }
        });
    }, { threshold: 0.3 });
    observerCar.observe(heroSplit);
}

// ==========  Toast ==========
function createToast() {
    if (!document.querySelector('.cart-toast')) {
        const toast = document.createElement('div');
        toast.className = 'cart-toast';
        document.body.appendChild(toast);
        return toast;
    }
    return document.querySelector('.cart-toast');
}

function showToast(message) {
    const toast = createToast();
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2200);
}

function addStatsSection() {
    const carsSection = document.querySelector('.cars-section');
    if (carsSection && !document.querySelector('.stats-row')) {
        const statsHTML = `
            <div class="stats-row">
                <div class="stat-item">
                    <div class="stat-number" data-target="150">0</div>
                    <div class="stat-label">+ Premium Vehicles</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number" data-target="25">0</div>
                    <div class="stat-label">Years Excellence</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number" data-target="520">0</div>
                    <div class="stat-label">Happy Clients</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number" data-target="12">0</div>
                    <div class="stat-label">Global Locations</div>
                </div>
            </div>
        `;
        const pagination = document.querySelector('.pagination-container');
        if (pagination) {
            pagination.insertAdjacentHTML('beforebegin', statsHTML);
        } else {
            carsSection.insertAdjacentHTML('beforeend', statsHTML);
        }
        animateStats();
    }
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const increment = target / 60;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };
        updateCounter();
    });
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            animateStats();
        }
    });
}, { threshold: 0.5 });

setTimeout(() => {
    addStatsSection();
    const statsRow = document.querySelector('.stats-row');
    if (statsRow) statsObserver.observe(statsRow);
}, 500);

function initCustomCursor() {
    if (!document.querySelector('.custom-cursor-dot')) {
        const dot = document.createElement('div');
        dot.className = 'custom-cursor-dot';
        const follower = document.createElement('div');
        follower.className = 'custom-cursor-follower';
        document.body.appendChild(dot);
        document.body.appendChild(follower);
        
        document.addEventListener('mousemove', (e) => {
            dot.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
            follower.style.transform = `translate(${e.clientX - 18}px, ${e.clientY - 18}px)`;
        });
        
        const hoverElements = document.querySelectorAll('a, button, .cart-icon-card, .filter-btn, .view-details-btn, .explore-btn');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                follower.style.width = '52px';
                follower.style.height = '52px';
                follower.style.opacity = '0.3';
            });
            el.addEventListener('mouseleave', () => {
                follower.style.width = '36px';
                follower.style.height = '36px';
                follower.style.opacity = '0.5';
            });
        });
    }
}

if (window.innerWidth > 768) {
    initCustomCursor();
}
let cartItems = [];
let cartCount = 0;

const cartIcon = document.querySelector('.fa-cart-shopping');
if (cartIcon) {
    cartIcon.style.position = 'relative';
    
    const cartBadge = document.createElement('span');
    cartBadge.className = 'cart-badge';
    cartBadge.textContent = '0';
const cartLink = document.querySelector('.icons a[href="cart.html"]');
if (cartLink) {
    cartLink.style.position = 'relative';
    cartLink.appendChild(cartBadge);
} else if (cartIcon.parentElement) {
    cartIcon.parentElement.style.position = 'relative';
    cartIcon.parentElement.appendChild(cartBadge);
}
    
    function updateCartBadge() {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'block' : 'none';
    }
    
    function addToCart(itemName, itemPrice) {
        cartItems.push({ name: itemName, price: itemPrice });
        cartCount++;
        updateCartBadge();
        
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 200);
        
        showToast(`✨ ${itemName} added to cart!`);
        
        localStorage.setItem('cart', JSON.stringify(cartItems));
        localStorage.setItem('cartCount', cartCount);
    }
    
    function bindCartEvents() {
        document.querySelectorAll('.cart-icon-card').forEach(icon => {
            icon.removeEventListener('click', handleCartClick);
            icon.addEventListener('click', handleCartClick);
        });
    }
    
    function handleCartClick(e) {
        e.stopPropagation();
        const itemName = this.getAttribute('data-car') || this.getAttribute('data-bike') || 'Item';
        const itemPrice = this.getAttribute('data-price') || '';
        addToCart(itemName, itemPrice);
    }
    
    bindCartEvents();
    
    const cartObserver = new MutationObserver(() => bindCartEvents());
    cartObserver.observe(document.body, { childList: true, subtree: true });
    
    cartIcon.addEventListener('click', () => {
        window.location.href = 'cart.html';
    });
    
    const savedCart = localStorage.getItem('cart');
    const savedCount = localStorage.getItem('cartCount');
    if (savedCart) {
        cartItems = JSON.parse(savedCart);
        cartCount = parseInt(savedCount) || cartItems.length;
        updateCartBadge();
    }
}


(function initFancyCursor() {
    if (window.innerWidth <= 768) return;
    
    const oldDot = document.querySelector('.fancy-cursor-dot');
    const oldRing = document.querySelector('.fancy-cursor-ring');
    if (oldDot) oldDot.remove();
    if (oldRing) oldRing.remove();
    
    const dot = document.createElement('div');
    dot.className = 'fancy-cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'fancy-cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });
    
    function smoothMove() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
        requestAnimationFrame(smoothMove);
    }
    smoothMove();
    
    const elements = document.querySelectorAll('a, button, .cart-icon-card, .filter-btn, .view-details-btn, .explore-btn, .path-card, .car-card, .dropdown-btn, .btn-get-started, .btn, .icons i, .rent-now-btn, .duration-btn');
    
    elements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            ring.classList.add('hover');
            dot.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            ring.classList.remove('hover');
            dot.classList.remove('hover');
        });
    });
})();

const animateOnScroll = document.querySelectorAll('.car-card, .rent-card, .path-card, .featured-gallery, .why-rent-container');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            scrollObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

animateOnScroll.forEach(el => {
    if (!el.classList.contains('car-card') && !el.classList.contains('rent-card')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
        scrollObserver.observe(el);
    }
});

const getStartedBtn = document.querySelector('.btn-get-started');
if (getStartedBtn) {
    setInterval(() => {
        getStartedBtn.style.transform = 'scale(1.02)';
        setTimeout(() => {
            getStartedBtn.style.transform = 'scale(1)';
        }, 500);
    }, 3000);
}

