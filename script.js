document.addEventListener('DOMContentLoaded', function() {
    // Blur reveal on hero image
    var heroReveal = document.getElementById('hero-image-reveal');
    var heroHandle = document.getElementById('hero-reveal-handle');
    var heroSharp = heroReveal ? heroReveal.querySelector('.hero-img-sharp') : null;
    var heroBlurred = heroReveal ? heroReveal.querySelector('.hero-img-blurred') : null;
    if (heroReveal && heroHandle && heroSharp && heroBlurred) {
        var revealPercent = 0;
        var isDragging = false;

        function updateHeroReveal(pct) {
            revealPercent = Math.max(0, Math.min(100, pct));
            heroSharp.style.clipPath = 'inset(0 0 0 ' + (100 - revealPercent) + '%)';
            heroBlurred.style.clipPath = 'inset(0 ' + revealPercent + '% 0 0)';
            heroHandle.style.left = revealPercent + '%';
        }

        function onMove(clientX) {
            var rect = heroReveal.getBoundingClientRect();
            var pct = ((clientX - rect.left) / rect.width) * 100;
            updateHeroReveal(pct);
        }

        updateHeroReveal(0);
        heroReveal.addEventListener('mousedown', function(e) {
            isDragging = true;
            onMove(e.clientX);
        });
        heroReveal.addEventListener('touchstart', function(e) {
            isDragging = true;
            onMove(e.touches[0].clientX);
        });
        window.addEventListener('mousemove', function(e) {
            if (isDragging) onMove(e.clientX);
        });
        window.addEventListener('touchmove', function(e) {
            if (isDragging) onMove(e.touches[0].clientX);
        }, { passive: true });
        window.addEventListener('mouseup', function() { isDragging = false; });
        window.addEventListener('touchend', function() { isDragging = false; });
        heroReveal.addEventListener('mouseleave', function() { isDragging = false; });
    }

    // Floating hearts
    var heartsContainer = document.getElementById('floating-hearts');
    if (heartsContainer) {
        var hearts = ['\u2764\uFE0F', '\u2764', '\uD83D\uDC96', '\uD83D\uDC9B', '\uD83D\uDC9D'];
        for (var i = 0; i < 12; i++) {
            var h = document.createElement('span');
            h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            h.style.left = Math.random() * 100 + '%';
            h.style.top = Math.random() * 100 + '%';
            h.style.animationDuration = (6 + Math.random() * 6) + 's';
            h.style.animationDelay = Math.random() * 4 + 's';
            heartsContainer.appendChild(h);
        }
    }

    // Fire Blast animation on marquee header
    function fireBlast(x, y) {
        var colors = ['#ff4d6d', '#ffd200', '#00c6ff', '#6a11cb', '#ff6a00', '#00ff9f'];
        for (var i = 0; i < 70; i++) {
            var f = document.createElement('div');
            f.className = 'marquee-fire';
            var angle = Math.random() * Math.PI * 2;
            var dist = 70 + Math.random() * 120;
            f.style.left = x + 'px';
            f.style.top = y + 'px';
            f.style.background = colors[Math.floor(Math.random() * colors.length)];
            f.style.setProperty('--x', Math.cos(angle) * dist + 'px');
            f.style.setProperty('--y', Math.sin(angle) * dist + 'px');
            document.body.appendChild(f);
            (function(el) { setTimeout(function() { el.remove(); }, 2000); })(f);
        }
        var wave = document.createElement('div');
        wave.className = 'marquee-wave';
        wave.style.left = x + 'px';
        wave.style.top = y + 'px';
        document.body.appendChild(wave);
        setTimeout(function() { wave.remove(); }, 2000);
    }

    function autoBlast() {
        var marquee = document.getElementById('marquee');
        if (!marquee) return;
        var rect = marquee.getBoundingClientRect();
        fireBlast(rect.left + 80, rect.top + rect.height / 2);
        fireBlast(rect.right - 80, rect.top + rect.height / 2);
    }

    function launchRocketThenBlast() {
        var rocket = document.createElement('div');
        rocket.className = 'rocket-launch';
        document.body.appendChild(rocket);
        setTimeout(function() {
            autoBlast();
            rocket.remove();
        }, 2100);
        setTimeout(function() { rocket.remove(); }, 2500);
    }

    setTimeout(launchRocketThenBlast, 800);
    setInterval(launchRocketThenBlast, 5000);

    // Social proof notification - 30 entries, 4-6 sec each
    const notifications = [
        'Priya from Mumbai', 'Rahul from Delhi', 'Anya from Jaipur', 'Vikram from Bangalore',
        'Meera from Chennai', 'Karan from Hyderabad', 'Neha from Pune', 'Rohan from Kolkata',
        'Aisha from Ahmedabad', 'Arjun from Lucknow', 'Sneha from Indore', 'Aditya from Chandigarh',
        'Kavya from Kochi', 'Ravi from Nagpur', 'Pooja from Surat', 'Siddharth from Bhopal',
        'Divya from Coimbatore', 'Manish from Vadodara', 'Anjali from Nashik', 'Ritika from Patna',
        'Varun from Ludhiana', 'Ishita from Kanpur', 'Nikhil from Jaipur', 'Shreya from Guwahati',
        'Amit from Ranchi', 'Tanvi from Thiruvananthapuram', 'Kunal from Raipur', 'Preeti from Dehradun',
        'Sonal from Mumbai', 'Raj from Jaipur'
    ];

    const popup = document.getElementById('notification-popup');
    const nameEl = document.getElementById('notification-name');
    let notifIndex = 0;
    let isFirst = true;

    function showNextNotification() {
        if (!popup || !nameEl) return;
        if (isFirst) {
            nameEl.textContent = notifications[notifIndex];
            notifIndex = (notifIndex + 1) % notifications.length;
            isFirst = false;
            scheduleNext();
            return;
        }
        popup.classList.add('notification-fade');
        setTimeout(() => {
            nameEl.textContent = notifications[notifIndex];
            notifIndex = (notifIndex + 1) % notifications.length;
            popup.classList.remove('notification-fade');
            scheduleNext();
        }, 300);
    }

    function scheduleNext() {
        const delayMs = 4000 + Math.random() * 2000;
        setTimeout(showNextNotification, delayMs);
    }

    if (popup && nameEl) {
        showNextNotification();
    }

    // Past Work mobile slider
    const pastWorkSlides = document.querySelectorAll('.past-work-slide');
    const pastWorkPrev = document.querySelector('.past-work-arrow.prev');
    const pastWorkNext = document.querySelector('.past-work-arrow.next');
    let pastWorkIndex = 0;

    function showPastWorkSlide(index) {
        pastWorkIndex = (index + pastWorkSlides.length) % pastWorkSlides.length;
        pastWorkSlides.forEach((s, i) => s.classList.toggle('active', i === pastWorkIndex));
    }

    if (pastWorkPrev) pastWorkPrev.addEventListener('click', () => showPastWorkSlide(pastWorkIndex - 1));
    if (pastWorkNext) pastWorkNext.addEventListener('click', () => showPastWorkSlide(pastWorkIndex + 1));

    // Auto-advance slider (helps on mobile when arrows are hidden)
    setInterval(() => showPastWorkSlide(pastWorkIndex + 1), 4000);

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            faqItems.forEach(i => i.classList.remove('open'));
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });

    // 24-minute countdown timer for sticky footer
    const minEl = document.getElementById('footer-min');
    const secEl = document.getElementById('footer-sec');
    const revealBtn = document.getElementById('reveal-btn');
    const footerContent = document.getElementById('sticky-footer-content');
    const offerExpired = document.getElementById('offer-expired');

    if (minEl && secEl && revealBtn) {
        let totalSeconds = 24 * 60; // 24 minutes

        function pad(num) {
            return String(num).padStart(2, '0');
        }

        function updateFooterTimer() {
            if (totalSeconds <= 0) {
                footerContent.style.display = 'none';
                if (offerExpired) offerExpired.style.display = 'block';
                if (revealBtn) {
                    revealBtn.classList.add('disabled');
                    revealBtn.removeAttribute('href');
                    revealBtn.style.pointerEvents = 'none';
                }
                return;
            }
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            minEl.textContent = pad(minutes);
            secEl.textContent = pad(seconds);
            totalSeconds--;
        }

        updateFooterTimer();
        setInterval(updateFooterTimer, 1000);
    }
});
