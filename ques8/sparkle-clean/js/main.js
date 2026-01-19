// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Toggle mobile menu
    hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Close mobile menu when clicking on a link
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80; // Height of fixed header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Sticky Navigation on Scroll
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            navbar.style.background = 'white';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            return;
        }

        if (currentScroll > lastScroll && currentScroll > navbar.offsetHeight) {
            // Scroll down
            navbar.style.transform = `translateY(-${navbar.offsetHeight}px)`;
            navbar.style.boxShadow = 'none';
        } else {
            // Scroll up
            navbar.style.transform = 'translateY(0)';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const name = this.querySelector('[name="name"]').value;
            const email = this.querySelector('[name="email"]').value;
            const phone = this.querySelector('[name="phone"]').value;
            const service = this.querySelector('[name="service"]').value;
            const message = this.querySelector('[name="message"]').value;

            // Create formatted text content
            const timestamp = new Date().toLocaleString('en-IN', {
                timeZone: 'Asia/Kolkata',
                dateStyle: 'full',
                timeStyle: 'long'
            });

            const formContent = `
===========================================
CONTACT FORM SUBMISSION
===========================================
Date & Time: ${timestamp}
-------------------------------------------
Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}
Message: ${message}
===========================================

`;

            // Save to file
            saveToFile(formContent);

            // Show success message
            alert('Thank you for your message! Your details have been saved. We will get back to you soon.');

            // Reset form
            this.reset();
        });
    }

    // Feedback Form submission
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const name = this.querySelector('[name="name"]').value;
            const email = this.querySelector('[name="email"]').value;
            const rating = this.querySelector('[name="rating"]').value;
            const feedback = this.querySelector('[name="feedback"]').value;

            // Create formatted text content
            const timestamp = new Date().toLocaleString('en-IN', {
                timeZone: 'Asia/Kolkata',
                dateStyle: 'full',
                timeStyle: 'long'
            });

            const ratingStars = '⭐'.repeat(parseInt(rating));
            const ratingText = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][parseInt(rating) - 1];

            const feedbackContent = `
===========================================
CUSTOMER FEEDBACK
===========================================
Date & Time: ${timestamp}
-------------------------------------------
Name: ${name}
Email: ${email}
Rating: ${ratingStars} (${rating}/5 - ${ratingText})
-------------------------------------------
Feedback:
${feedback}
===========================================

`;

            // Save to file
            saveFeedbackToFile(feedbackContent);

            // Show success message
            alert('Thank you for your feedback! Your response has been saved. We appreciate your input!');

            // Reset form
            this.reset();
        });
    }

    // Function to save feedback data to a local text file
    function saveFeedbackToFile(content) {
        try {
            // Create a blob with the content (UTF-8 encoded)
            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });

            // Create a temporary link element
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.href = url;

            // Set the filename with timestamp
            const now = new Date();
            const dateStr = now.toISOString().split('T')[0];
            const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '-');
            const filename = `feedback_${dateStr}_${timeStr}.txt`;
            link.download = filename;

            // Make sure the link is hidden
            link.style.display = 'none';

            // Append to body, trigger download, then remove
            document.body.appendChild(link);
            link.click();

            // Clean up after a short delay to ensure download starts
            setTimeout(() => {
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }, 100);

            console.log('Feedback saved to:', filename);
        } catch (error) {
            console.error('Error saving feedback to file:', error);
            alert('There was an error saving the file. Please try again.');
        }
    }

    // Function to save data to a local text file
    function saveToFile(content) {
        try {
            // Create a blob with the content (UTF-8 encoded)
            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });

            // Create a temporary link element
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.href = url;

            // Set the filename with timestamp
            const now = new Date();
            const dateStr = now.toISOString().split('T')[0];
            const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '-');
            const filename = `contact_submission_${dateStr}_${timeStr}.txt`;
            link.download = filename;

            // Make sure the link is hidden
            link.style.display = 'none';

            // Append to body, trigger download, then remove
            document.body.appendChild(link);
            link.click();

            // Clean up after a short delay to ensure download starts
            setTimeout(() => {
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }, 100);

            console.log('Form data saved to:', filename);
        } catch (error) {
            console.error('Error saving to file:', error);
            alert('There was an error saving the file. Please try again.');
        }
    }

    // Add animation on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .stat, .testimonial');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial styles for animation
    document.querySelectorAll('.service-card, .stat, .testimonial').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Run animation on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    // Testimonial Slider (Simple Version)
    let currentTestimonial = 0;
    const testimonials = [
        {
            text: "The best cleaning service I've ever used! My home has never been cleaner.",
            author: "Sarah Johnson"
        },
        {
            text: "Professional, punctual, and thorough. I highly recommend SparkleClean!",
            author: "Michael Brown"
        },
        {
            text: "They did an amazing job on our office. Will definitely use them again.",
            author: "Emily Davis"
        }
    ];

    function showTestimonial(index) {
        const testimonialContainer = document.querySelector('.testimonial');
        if (testimonialContainer) {
            testimonialContainer.innerHTML = `
                <p>"${testimonials[index].text}"</p>
                <div class="client">- ${testimonials[index].author}</div>
            `;
        }
    }

    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 5000);

    // Initialize first testimonial
    showTestimonial(0);

    // ==================== CART FUNCTIONALITY ====================

    // Cart Management Functions
    function getCart() {
        const cart = localStorage.getItem('sparkleCleanCart');
        return cart ? JSON.parse(cart) : [];
    }

    function saveCart(cart) {
        localStorage.setItem('sparkleCleanCart', JSON.stringify(cart));
        updateCartBadge();
    }

    function addToCart(serviceName, price) {
        let cart = getCart();

        // Find if service already exists in cart
        const existingItemIndex = cart.findIndex(item => item.name === serviceName);

        if (existingItemIndex > -1) {
            // Increment quantity if exists
            cart[existingItemIndex].quantity += 1;
        } else {
            // Add new item
            cart.push({
                name: serviceName,
                price: parseInt(price),
                quantity: 1
            });
        }

        saveCart(cart);
        showCartNotification(`${serviceName} added to cart!`);
    }

    function removeFromCart(index) {
        let cart = getCart();
        cart.splice(index, 1);
        saveCart(cart);

        // If on cart page, re-render
        if (window.location.pathname.includes('cart.html')) {
            renderCartPage();
        }
    }

    function updateQuantity(index, newQuantity) {
        let cart = getCart();

        if (newQuantity < 1) {
            removeFromCart(index);
            return;
        }

        cart[index].quantity = newQuantity;
        saveCart(cart);

        // If on cart page, re-render
        if (window.location.pathname.includes('cart.html')) {
            renderCartPage();
        }
    }

    function getCartItemCount() {
        const cart = getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    }

    function getCartTotal() {
        const cart = getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    function updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            const count = getCartItemCount();
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'flex';
        }
    }

    function showCartNotification(message) {
        const notification = document.getElementById('cartNotification');
        const messageElement = document.getElementById('notificationMessage');

        if (notification && messageElement) {
            messageElement.textContent = message;
            notification.classList.add('show');

            // Hide after 3 seconds
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }
    }

    // Event listeners for "Add to Cart" buttons
    document.querySelectorAll('.btn-add-cart').forEach(button => {
        button.addEventListener('click', function () {
            const serviceName = this.getAttribute('data-service');
            const price = this.getAttribute('data-price');
            addToCart(serviceName, price);
        });
    });

    // Update cart badge on page load
    updateCartBadge();

    // ==================== CART PAGE SPECIFIC ====================

    function getServiceIcon(serviceName) {
        const icons = {
            'Residential Cleaning': 'fa-home',
            'Commercial Cleaning': 'fa-building',
            'Deep Cleaning': 'fa-couch',
            'Winter Deep Clean': 'fa-snowflake',
            'New Year Duo': 'fa-gift',
            'Commercial Cheer': 'fa-star'
        };
        return icons[serviceName] || 'fa-broom';
    }

    function renderCartPage() {
        const cartItemsContainer = document.getElementById('cartItemsContainer');
        const emptyCart = document.getElementById('emptyCart');
        const cart = getCart();

        if (!cartItemsContainer) return; // Not on cart page

        if (cart.length === 0) {
            cartItemsContainer.style.display = 'none';
            emptyCart.style.display = 'block';
        } else {
            cartItemsContainer.style.display = 'flex';
            emptyCart.style.display = 'none';

            // Render cart items
            cartItemsContainer.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <div class="cart-item-icon">
                        <i class="fas ${getServiceIcon(item.name)}"></i>
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">
                            ${item.name}
                            ${['Winter Deep Clean', 'New Year Duo', 'Commercial Cheer'].includes(item.name) ? '<span class="holiday-label">Holiday Offer</span>' : ''}
                        </div>
                        <div class="cart-item-price">₹${item.price} per service</div>
                    </div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${index}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="cart-item-total">
                        <span class="item-total-label">Subtotal</span>
                        <span class="item-total-price">₹${item.price * item.quantity}</span>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart(${index})" title="Remove item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');
        }

        // Update summary
        renderCartSummary();
    }

    function renderCartSummary() {
        const subtotalElement = document.getElementById('cartSubtotal');
        const taxElement = document.getElementById('cartTax');
        const totalElement = document.getElementById('cartTotal');
        const holidayDiscountRow = document.getElementById('holidayDiscountRow');
        const holidayDiscountValue = document.getElementById('holidayDiscountValue');
        const holidayCartBanner = document.getElementById('holidayCartBanner');

        if (!subtotalElement) return; // Not on cart page

        const cart = getCart();
        const subtotal = getCartTotal();

        // Calculate Holiday Savings
        let totalSavings = 0;
        let hasHolidayOffer = false;

        cart.forEach(item => {
            if (item.name === 'Winter Deep Clean') {
                totalSavings += (1500 - 1125) * item.quantity;
                hasHolidayOffer = true;
            } else if (item.name === 'New Year Duo') {
                totalSavings += (1600 - 1200) * item.quantity;
                hasHolidayOffer = true;
            } else if (item.name === 'Commercial Cheer') {
                hasHolidayOffer = true;
            }
        });

        // Show/Hide Holiday Elements
        if (hasHolidayOffer) {
            if (holidayCartBanner) holidayCartBanner.style.display = 'flex';
            if (holidayDiscountRow && totalSavings > 0) {
                holidayDiscountRow.style.display = 'flex';
                holidayDiscountValue.textContent = `-₹${totalSavings}`;
            } else if (holidayDiscountRow) {
                holidayDiscountRow.style.display = 'none';
            }
        } else {
            if (holidayCartBanner) holidayCartBanner.style.display = 'none';
            if (holidayDiscountRow) holidayDiscountRow.style.display = 'none';
        }

        const tax = 0;
        const total = subtotal + tax;

        subtotalElement.textContent = `₹${subtotal}`;
        taxElement.textContent = `₹${tax}`;
        totalElement.textContent = `₹${total}`;
    }

    // Make functions globally available for inline onclick handlers
    window.updateQuantity = updateQuantity;
    window.removeFromCart = removeFromCart;

    // Initialize cart page if we're on it
    if (window.location.pathname.includes('cart.html')) {
        renderCartPage();

        // Add checkout button handler
        const checkoutBtn = document.querySelector('.btn-checkout');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', function () {
                const cart = getCart();
                if (cart.length === 0) {
                    alert('Your cart is empty!');
                    return;
                }

                const total = getCartTotal();
                alert(`Thank you for your order!\n\nTotal Amount: ₹${total}\n\nWe will contact you shortly to confirm your booking.`);

                // Clear cart
                localStorage.removeItem('sparkleCleanCart');
                updateCartBadge();
                renderCartPage();
            });
        }
    }
});
