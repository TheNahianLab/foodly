    document.addEventListener('DOMContentLoaded', function () {
      const bar = document.getElementById('foodly-bar');
      const brand = document.getElementById('brand');
      const navList = document.getElementById('nav-list');
      const searchBtn = document.getElementById('search-btn');
      const cartBtn = document.getElementById('cart-btn');
      const navChips = document.querySelectorAll('.nav-chip');

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.from(bar, {
        y: -24,
        opacity: 0,
        duration: 0.5
      })
      .from(brand, {
        x: -12,
        opacity: 0,
        duration: 0.35
      }, "-=0.15")
      .from(navList.querySelectorAll('li'), {
        y: 10,
        opacity: 0,
        stagger: 0.05,
        duration: 0.3
      }, "-=0.2")
      .from([searchBtn, cartBtn], {
        y: -8,
        opacity: 0,
        stagger: 0.08,
        duration: 0.3
      }, "-=0.25");

   

      // Hover animations for nav
      navChips.forEach(chip => {
        chip.addEventListener('mouseenter', function () {
          gsap.to(this, { scale: 1.05, duration: 0.18 });
        });
        chip.addEventListener('mouseleave', function () {
          gsap.to(this, { scale: 1, duration: 0.18 });
        });
        chip.addEventListener('mousedown', function () {
          gsap.to(this, { scale: 0.98, duration: 0.08 });
        });
        chip.addEventListener('mouseup', function () {
          gsap.to(this, { scale: 1.05, duration: 0.12 });
        });
      });

      // Search and Cart click animation
      [searchBtn, cartBtn].forEach(btn => {
        btn.addEventListener('click', function () {
          gsap.to(this, {
            scale: 0.9,
            duration: 0.1,
            ease: "power2.in",
            yoyo: true,
            repeat: 1
          });
        });
      });
    });

 document.addEventListener('DOMContentLoaded', function() {
            
            // Register ScrollTrigger plugin
            gsap.registerPlugin(ScrollTrigger);

            // Initial page load animations
            const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
            
            tl.from("#category-section", { 
                y: 30, 
                opacity: 0, 
                duration: 0.6 
            })
            .from("#hero-section", { 
                y: 30, 
                opacity: 0, 
                duration: 0.6 
            }, "-=0.4")
            .from("#pairings-section", { 
                y: 30, 
                opacity: 0, 
                duration: 0.6 
            }, "-=0.4")
            .from("#order-sidebar", { 
                x: 30, 
                opacity: 0, 
                duration: 0.6 
            }, "-=0.5");

            // Hero food image entrance animation
            gsap.from("#food-image img", {
                scale: 0.8,
                rotation: -10,
                opacity: 0,
                duration: 1,
                ease: "back.out(1.7)",
                delay: 0.5
            });

            // Hero title animation
            gsap.from("#food-title", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                delay: 0.3
            });

            // Stagger animation for category buttons
            gsap.from(".category-btn", {
                y: 20,
                opacity: 0,
                duration: 0.4,
                stagger: 0.1,
                ease: "power2.out",
                delay: 0.2
            });

            // Stagger animation for ingredient items
            gsap.from(".ingredient-item", {
                scale: 0,
                rotation: 180,
                duration: 0.5,
                stagger: 0.1,
                ease: "back.out(1.7)",
                delay: 0.8
            });

            // Stagger animation for pairing cards
            gsap.from(".pairing-card", {
                x: 50,
                opacity: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out",
                delay: 0.6
            });

            // Stagger animation for order items
            gsap.from(".order-item", {
                x: 30,
                opacity: 0,
                duration: 0.4,
                stagger: 0.1,
                ease: "power2.out",
                delay: 0.7
            });

            // Category button interactions
            const categoryBtns = document.querySelectorAll('.category-btn');
            categoryBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons
                    categoryBtns.forEach(b => {
                        b.classList.remove('active', 'bg-black', 'text-white');
                        b.classList.add('bg-gray-100', 'text-gray-700');
                    });
                    
                    // Add active class to clicked button
                    this.classList.add('active', 'bg-black', 'text-white');
                    this.classList.remove('bg-gray-100', 'text-gray-700');
                    
                    // Scale animation
                    gsap.fromTo(this, 
                        { scale: 0.95 }, 
                        { scale: 1, duration: 0.2, ease: "back.out(1.7)" }
                    );
                });

                // Hover animations
                btn.addEventListener('mouseenter', function() {
                    if (!this.classList.contains('active')) {
                        gsap.to(this, { scale: 1.05, duration: 0.2 });
                    }
                });

                btn.addEventListener('mouseleave', function() {
                    if (!this.classList.contains('active')) {
                        gsap.to(this, { scale: 1, duration: 0.2 });
                    }
                });
            });

            // Size button interactions
            const sizeBtns = document.querySelectorAll('.size-btn');
            sizeBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons
                    sizeBtns.forEach(b => {
                        b.classList.remove('active', 'bg-black', 'text-white');
                        b.classList.add('bg-gray-100', 'text-gray-700');
                    });
                    
                    // Add active class to clicked button
                    this.classList.add('active', 'bg-black', 'text-white');
                    this.classList.remove('bg-gray-100', 'text-gray-700');
                    
                    // Scale animation
                    gsap.fromTo(this, 
                        { scale: 0.95 }, 
                        { scale: 1, duration: 0.2, ease: "back.out(1.7)" }
                    );
                });
            });

            // Quantity controls
            let quantity = 1;
            const qtyDisplay = document.getElementById('quantity');
            const qtyMinus = document.getElementById('qty-minus');
            const qtyPlus = document.getElementById('qty-plus');

            qtyMinus.addEventListener('click', function() {
                if (quantity > 1) {
                    quantity--;
                    qtyDisplay.textContent = quantity;
                    gsap.fromTo(qtyDisplay, 
                        { scale: 1.2 }, 
                        { scale: 1, duration: 0.2 }
                    );
                }
            });

            qtyPlus.addEventListener('click', function() {
                quantity++;
                qtyDisplay.textContent = quantity;
                gsap.fromTo(qtyDisplay, 
                    { scale: 1.2 }, 
                    { scale: 1, duration: 0.2 }
                );
            });

            // Add to order button animation
            const addToOrderBtn = document.getElementById('add-to-order');
            addToOrderBtn.addEventListener('click', function() {
                gsap.to(this, {
                    scale: 0.95,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    ease: "power2.inOut"
                });
                
                // Success feedback
                setTimeout(() => {
                    gsap.to(this, {
                        backgroundColor: "#10b981",
                        duration: 0.3,
                        onComplete: () => {
                            this.textContent = "Added!";
                            setTimeout(() => {
                                gsap.to(this, {
                                    backgroundColor: "#000000",
                                    duration: 0.3,
                                    onComplete: () => {
                                        this.textContent = "Add to order";
                                    }
                                });
                            }, 1000);
                        }
                    });
                }, 200);
            });

            // Confirm order button animation
            const confirmOrderBtn = document.getElementById('confirm-order');
            confirmOrderBtn.addEventListener('click', function() {
                gsap.to(this, {
                    scale: 0.95,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    ease: "power2.inOut"
                });
            });

            // Ingredient item hover animations
            const ingredientItems = document.querySelectorAll('.ingredient-item');
            ingredientItems.forEach(item => {
                item.addEventListener('mouseenter', function() {
                    gsap.to(this, { 
                        scale: 1.1, 
                        rotation: 5,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });

                item.addEventListener('mouseleave', function() {
                    gsap.to(this, { 
                        scale: 1, 
                        rotation: 0,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
            });

            // Pairing card hover animations
            const pairingCards = document.querySelectorAll('.pairing-card');
            pairingCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    gsap.to(this, { 
                        y: -5,
                        scale: 1.02,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });

                card.addEventListener('mouseleave', function() {
                    gsap.to(this, { 
                        y: 0,
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
            });

            // Floating animation for hero food image
            gsap.to("#food-image img", {
                y: -10,
                duration: 3,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true
            });

        });