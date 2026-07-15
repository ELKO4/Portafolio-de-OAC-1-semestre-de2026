document.addEventListener('DOMContentLoaded', () => {
    // === THEME TOGGLE LOGIC ===
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;
    
    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        bodyElement.classList.remove('dark-theme');
        bodyElement.classList.add('light-theme');
    } else {
        bodyElement.classList.add('dark-theme');
        bodyElement.classList.remove('light-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('dark-theme')) {
            bodyElement.classList.remove('dark-theme');
            bodyElement.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            bodyElement.classList.remove('light-theme');
            bodyElement.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });

    // === MOBILE MENU LOGIC ===
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        sidebar.classList.toggle('active');
    });

    // Close sidebar on link click (mobile)
    const navLinks = document.querySelectorAll('.nav-item');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            sidebar.classList.remove('active');
        });
    });

    // === SCROLL SPY LOGIC ===
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3 // Trigger when 30% of the section is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // === MODAL PREVIEW LOGIC ===
    const modal = document.getElementById('preview-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalDownload = document.getElementById('modal-download');
    const modalClose = document.getElementById('modal-close');
    const modalFileIconContainer = document.querySelector('.modal-file-icon');

    // File type icon SVGs mapping
    const icons = {
        pdf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
        video: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
        image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`
    };

    // Open modal on preview click
    const previewButtons = document.querySelectorAll('.preview-btn');
    previewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.file-card');
            if (!card) return;

            const filePath = card.getAttribute('data-path');
            const fileType = card.getAttribute('data-type');
            const fileName = card.querySelector('.file-name').textContent;

            // Set Title & Download Link
            modalTitle.textContent = fileName;
            modalDownload.setAttribute('href', filePath);
            
            // Set Modal Icon Header
            modalFileIconContainer.className = `modal-file-icon ${fileType}`;
            modalFileIconContainer.innerHTML = icons[fileType] || '';

            // Clean previous content
            modalBody.innerHTML = '';

            // Create preview based on file type
            if (fileType === 'pdf') {
                const iframe = document.createElement('iframe');
                iframe.src = filePath;
                modalBody.appendChild(iframe);
            } else if (fileType === 'video') {
                const video = document.createElement('video');
                video.src = filePath;
                video.controls = true;
                video.autoplay = true;
                modalBody.appendChild(video);
            } else if (fileType === 'image') {
                const img = document.createElement('img');
                img.src = filePath;
                img.alt = fileName;
                modalBody.appendChild(img);
            } else {
                // Fallback for unexpected formats
                modalBody.innerHTML = `
                    <div class="modal-unsupported-preview">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        <p>Este archivo no se puede previsualizar directamente. Por favor, descárgalo para abrirlo en tu dispositivo.</p>
                    </div>
                `;
            }

            // Show Modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Stop background scrolling
        });
    });

    // Close Modal Logic
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore background scrolling
        
        // Stop video playback by clearing the body
        setTimeout(() => {
            modalBody.innerHTML = '';
        }, 300);
    };

    modalClose.addEventListener('click', closeModal);
    
    // Close modal on click outside container
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});
