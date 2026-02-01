// Initialize AOS Animation
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Gallery Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.padding = '15px 0';
    }
});

// Smooth Scroll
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

// Form Submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('तपाईंको सन्देश प्राप्त भयो! हामी चाँडै सम्पर्क गर्नेछौं।');
    this.reset();
});

// Gallery Lightbox
galleryItems.forEach(item => {
    item.addEventListener('click', function () {
        const img = this.querySelector('img');
        const overlay = this.querySelector('.gallery-overlay h4').textContent;

        const modal = document.createElement('div');
        modal.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.9);
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: column;
                    cursor: pointer;
                    opacity: 0;
                    transition: opacity 0.3s;
                `;

        modal.innerHTML = `
                    <img src="${img.src}" style="max-width: 90%; max-height: 80%; border-radius: 10px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
                    <h3 style="color: white; margin-top: 20px; font-weight: 600;">${overlay}</h3>
                `;

        document.body.appendChild(modal);
        setTimeout(() => modal.style.opacity = '1', 10);

        modal.addEventListener('click', () => {
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        });
    });
});


// Sound Toggle Function

// Video Play Function
document.querySelectorAll('.click-video').forEach(video => {
    video.addEventListener('click', function () {
        if (this.paused) {
            this.play();
            this.muted = false;
            this.parentElement.classList.add('playing');
        } else {
            this.pause();
            this.parentElement.classList.remove('playing');
        }
    });
});

// Sound Toggle Function
function toggleSound(videoId, btn) {
    const video = document.getElementById(videoId);

    if (video.muted) {
        video.muted = false;
        btn.textContent = "🔇";
    } else {
        video.muted = true;
        btn.textContent = "🔇";
    }
}


// full screen 


