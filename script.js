document.addEventListener("DOMContentLoaded", () => {
    // === Dynamic Countdown Logic ===
    const targetAkad = new Date("2026-06-05T08:00:00").getTime();

    // DOM Elements
    const elDays = document.getElementById('days');
    const elHours = document.getElementById('hours');
    const elMinutes = document.getElementById('minutes');
    const elSeconds = document.getElementById('seconds');
    const countdownTitle = document.getElementById('countdown-title');
    const countdownMessage = document.getElementById('countdown-message');

    function updateCountdown() {
        const now = new Date().getTime();
        
        const targetDate = targetAkad;
        const eventName = "Akad Nikah";
        countdownTitle.textContent = "Menuju Akad Nikah";

        if (now >= targetDate) {
            // Event has passed
            elDays.textContent = "00";
            elHours.textContent = "00";
            elMinutes.textContent = "00";
            elSeconds.textContent = "00";
            countdownTitle.textContent = "Acara Telah Berlangsung";
            countdownMessage.textContent = "Terima kasih atas doa restu Anda.";
            return; // Stop the countdown
        }

        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Format to 2 digits
        elDays.textContent = days < 10 ? "0" + days : days;
        elHours.textContent = hours < 10 ? "0" + hours : hours;
        elMinutes.textContent = minutes < 10 ? "0" + minutes : minutes;
        elSeconds.textContent = seconds < 10 ? "0" + seconds : seconds;

        countdownMessage.textContent = `Nantikan momen ${eventName} kami.`;
    }

    // Initial call
    updateCountdown();

    // Update every 1 second
    setInterval(updateCountdown, 1000);

    // === Copy to Clipboard Logic ===
    const copyBtns = document.querySelectorAll('.btn-copy');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const danaNumber = document.getElementById(targetId).innerText;
            navigator.clipboard.writeText(danaNumber).then(() => {
                const originalText = btn.innerText;
                btn.innerText = "Tersalin!";
                setTimeout(() => {
                    btn.innerText = originalText;
                }, 2000);
            }).catch(err => {
                console.error("Failed to copy text: ", err);
            });
        });
    });

    // === Wishes Form Logic (Persistent via LocalStorage) ===
    const wishesForm = document.getElementById('wishes-form');
    const wishesList = document.getElementById('wishes-list');
    const WISHES_STORAGE_KEY = 'wedding_wishes_yudi_pitriani';

    const renderWishes = () => {
        const savedWishes = JSON.parse(localStorage.getItem(WISHES_STORAGE_KEY)) || [];
        
        if (savedWishes.length > 0) {
            wishesList.innerHTML = ''; // clear default dummy content
            savedWishes.forEach(wish => {
                const wishEl = document.createElement('div');
                wishEl.className = 'wish-item fade-in';
                wishEl.innerHTML = `
                    <h4>${wish.name}</h4>
                    <p>${wish.message}</p>
                    <small style="font-size: 0.65rem; color: var(--color-gold-light); margin-top: 5px; display: block;">${wish.date}</small>
                `;
                wishesList.appendChild(wishEl);
            });
        }
    };

    if (wishesForm && wishesList) {
        // Load wishes on start
        renderWishes();

        wishesForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('wish-name').value.trim();
            const messageInput = document.getElementById('wish-message').value.trim();

            if (nameInput === "" || messageInput === "") return;

            const dateObj = new Date();
            const dateStr = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

            const newWish = { name: nameInput, message: messageInput, date: dateStr };
            const savedWishes = JSON.parse(localStorage.getItem(WISHES_STORAGE_KEY)) || [];
            
            // Add new wish to the beginning of the array
            savedWishes.unshift(newWish);
            
            // Save back to local storage
            localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(savedWishes));

            // Re-render
            renderWishes();
            wishesForm.reset();
        });
    }

    // === Cover Screen & Music Logic ===
    const coverScreen = document.getElementById('cover-screen');
    const btnOpen = document.getElementById('btn-open-invitation');
    const music = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    let isPlaying = false;

    if (btnOpen && coverScreen) {
        btnOpen.addEventListener('click', () => {
            // Animate cover screen out
            coverScreen.classList.add('slide-up-out');
            
            // Allow scrolling on body and trigger hero animations
            setTimeout(() => {
                document.body.classList.remove('locked');
                document.body.classList.add('invitation-opened');
                coverScreen.style.display = 'none';
            }, 1000);

            // Play background music
            if (music) {
                music.play().then(() => {
                    isPlaying = true;
                    if (musicToggle) musicToggle.classList.add('playing');
                }).catch(err => console.log("Audio playback failed:", err));
            }
        });
    }

    if (musicToggle && music) {
        musicToggle.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent body click from interfering
            if (isPlaying) {
                music.pause();
                musicToggle.classList.remove('playing');
            } else {
                music.play();
                musicToggle.classList.add('playing');
            }
            isPlaying = !isPlaying;
        });
    }

    // === Scroll Reveal Logic ===
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // === Lightbox Logic ===
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    if (lightbox && galleryItems) {
        galleryItems.forEach(img => {
            img.parentElement.addEventListener('click', () => {
                lightbox.style.display = 'block';
                // Small delay to allow display:block to apply before adding opacity class
                setTimeout(() => {
                    lightbox.classList.add('show');
                    lightboxImg.src = img.src;
                }, 10);
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove('show');
            setTimeout(() => {
                lightbox.style.display = 'none';
                lightboxImg.src = '';
            }, 500); // Matches the CSS transition duration
        };

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target !== lightboxImg) {
                closeLightbox();
            }
        });
    }

    // === Bottom Navigation Active State ===
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150; // offset for smoother transition
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
});
