// Portfolio Interactions and Dynamic Preview Engine

document.addEventListener('DOMContentLoaded', () => {
    

    // --- MOBILE NAVIGATION ---
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('open');
        const icon = mobileMenuToggle.querySelector('i');
        if (mainNav.classList.contains('open')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // Smooth active navigation highlighting on scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });


    // --- DYNAMIC URL PREVIEWS ---
    const previewCards = document.querySelectorAll('.project-preview-card');

    // Local static fallback data for projects
    const fallbackData = {
        'https://aura-wsp.vercel.app/': {
            title: 'AURA - Turning Closets Into Income + Impact',
            description: 'The platform making circular fashion the default. Trade, rent, resell, bid, or donate clothes in a modern social marketplace.',
            image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80',
            logo: 'https://aura-wsp.vercel.app/favicon.ico'
        },
        'https://shift-out.vercel.app/': {
            title: 'SHIFT OUT | Student Tech Innovation Community',
            description: 'Where student ideas shift into reality. Driven by CS students turning ideas into action through hackathons, collaboration, and code.',
            image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80',
            logo: 'https://shift-out.vercel.app/favicon.ico'
        },
        'https://github.com/thatjohnlagman/pup-grade-watcher': {
            title: 'GitHub - thatjohnlagman/pup-grade-watcher',
            description: 'PUPSIS Grade Watcher: Automatically checks PUPSIS hourly for grade releases and sends email notifications.',
            image: 'https://opengraph.githubassets.com/1/thatjohnlagman/pup-grade-watcher',
            logo: 'https://github.githubassets.com/favicons/favicon.svg'
        }
    };

    previewCards.forEach(card => {
        const url = card.getAttribute('data-url');
        const fallback = fallbackData[url] || { title: 'External Website', description: 'Visit project link.', image: '' };

        // Fetch dynamic metadata from Microlink
        fetch(`https://api.microlink.io?url=${encodeURIComponent(url)}`)
            .then(res => {
                if (!res.ok) throw new Error('Network error fetching preview');
                return res.json();
            })
            .then(response => {
                if (response.status === 'success' && response.data) {
                    renderPreviewCard(card, response.data, url);
                } else {
                    renderPreviewCard(card, fallback, url);
                }
            })
            .catch(err => {
                console.warn(`Microlink API failed for ${url}, utilizing static cache/fallback.`, err);
                renderPreviewCard(card, fallback, url);
            });
    });

    function renderPreviewCard(container, data, targetUrl) {
        const title = data.title || 'Visit Project';
        const description = data.description || 'No description preview available.';
        const imageUrl = (data.image && typeof data.image === 'object') ? data.image.url : (data.image || '');
        const logoUrl = (data.logo && typeof data.logo === 'object') ? data.logo.url : (data.logo || '');
        const displayUrl = data.url ? new URL(data.url).hostname : new URL(targetUrl).hostname;

        container.innerHTML = `
            <a href="${targetUrl}" target="_blank" class="preview-card-anchor">
                <div class="preview-card-image-box">
                    ${imageUrl ? `<img src="${imageUrl}" alt="Preview screenshot of ${title}" class="preview-card-img" onerror="this.src='https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80'">` : '<div class="preview-card-placeholder"><i class="fa-solid fa-window-maximize"></i></div>'}
                </div>
                <div class="preview-card-body">
                    <div class="preview-card-siteinfo">
                        ${logoUrl ? `<img src="${logoUrl}" alt="" class="preview-card-logo" onerror="this.style.display='none'">` : '<i class="fa-solid fa-globe preview-card-globe"></i>'}
                        <span class="preview-card-domain">${displayUrl}</span>
                    </div>
                    <h4 class="preview-card-title">${title}</h4>
                    <p class="preview-card-desc">${description}</p>
                </div>
            </a>
        `;
    }


    // --- CONTACT FORM VALIDATION ---
    const contactForm = document.getElementById('portfolio-contact-form');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        // Reset error visibility
        document.querySelectorAll('.error-msg').forEach(el => el.classList.remove('visible'));
        document.querySelectorAll('input, textarea').forEach(el => el.classList.remove('invalid'));

        // Name Validation
        if (!nameInput.value.trim()) {
            document.getElementById('name-error').classList.add('visible');
            nameInput.classList.add('invalid');
            isValid = false;
        }

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            document.getElementById('email-error').classList.add('visible');
            emailInput.classList.add('invalid');
            isValid = false;
        }

        // Message Validation
        if (!messageInput.value.trim()) {
            document.getElementById('message-error').classList.add('visible');
            messageInput.classList.add('invalid');
            isValid = false;
        }

        // Display success alert and clear inputs if valid
        if (isValid) {
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();

            alert(`Thank you for contacting me, ${name}!\n\nI have received your message and will reach out to you shortly at ${email}.`);
            
            contactForm.reset();
        }
    });

    // Real-time input clearing validation errors
    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim()) {
                input.classList.remove('invalid');
                const errorId = `${input.id.replace('form-', '')}-error`;
                const errorEl = document.getElementById(errorId);
                if (errorEl) errorEl.classList.remove('visible');
            }
        });
    });
});
