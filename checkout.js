document.addEventListener('DOMContentLoaded', function() {
    const basePrice = 489;

    // Floating hearts - checkout
    var heartsContainer = document.getElementById('floating-hearts-checkout');
    if (heartsContainer) {
        var hearts = ['\u2764\uFE0F', '\u2764', '\uD83D\uDC96', '\uD83D\uDC9B', '\uD83D\uDC9D'];
        for (var i = 0; i < 10; i++) {
            var h = document.createElement('span');
            h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            h.style.left = Math.random() * 100 + '%';
            h.style.top = Math.random() * 100 + '%';
            h.style.animationDuration = (5 + Math.random() * 6) + 's';
            h.style.animationDelay = Math.random() * 3 + 's';
            heartsContainer.appendChild(h);
        }
    }

    // Before/After reveal slider - checkout
    var checkoutReveal = document.getElementById('checkout-reveal');
    var checkoutHandle = document.getElementById('checkout-reveal-handle');
    var revealSharp = checkoutReveal ? checkoutReveal.querySelector('.reveal-img-sharp') : null;
    var revealBlurred = checkoutReveal ? checkoutReveal.querySelector('.reveal-img-blurred') : null;
    if (checkoutReveal && checkoutHandle && revealSharp && revealBlurred) {
        var revPct = 0;
        var revDrag = false;
        function updateReveal(pct) {
            revPct = Math.max(0, Math.min(100, pct));
            revealSharp.style.clipPath = 'inset(0 0 0 ' + (100 - revPct) + '%)';
            revealBlurred.style.clipPath = 'inset(0 ' + revPct + '% 0 0)';
            checkoutHandle.style.left = revPct + '%';
        }
        function onRevMove(clientX) {
            var rect = checkoutReveal.getBoundingClientRect();
            updateReveal(((clientX - rect.left) / rect.width) * 100);
        }
        updateReveal(0);
        checkoutReveal.addEventListener('mousedown', function(e) { revDrag = true; onRevMove(e.clientX); });
        checkoutReveal.addEventListener('touchstart', function(e) { revDrag = true; onRevMove(e.touches[0].clientX); });
        window.addEventListener('mousemove', function(e) { if (revDrag) onRevMove(e.clientX); });
        window.addEventListener('touchmove', function(e) { if (revDrag) onRevMove(e.touches[0].clientX); }, { passive: true });
        window.addEventListener('mouseup', function() { revDrag = false; });
        window.addEventListener('touchend', function() { revDrag = false; });
        checkoutReveal.addEventListener('mouseleave', function() { revDrag = false; });
    }

    // Fire Blast animation on marquee header (same as index)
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

    // Form modal - desktop: hide on load, open on Complete Purchase, close button
    const formOverlay = document.getElementById('form-modal-overlay');
    const formClose = document.getElementById('form-modal-close');
    const completePurchaseBtn = document.getElementById('complete-purchase');
    
    function openFormModal() {
        if (formOverlay) {
            formOverlay.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeFormModal() {
        if (formOverlay) {
            formOverlay.classList.remove('is-open');
            document.body.style.overflow = '';
        }
    }
    
    completePurchaseBtn?.addEventListener('click', function(e) {
        e.preventDefault();
        openFormModal();
    });
    
    formClose?.addEventListener('click', closeFormModal);
    
    formOverlay?.addEventListener('click', function(e) {
        if (e.target === formOverlay) closeFormModal();
    });
    let addonsTotal = 0;
    const baseTotalValue = 4996;

    // Add-on checkboxes
    document.querySelectorAll('.addon-card').forEach(card => {
        const checkbox = card.querySelector('.addon-checkbox');
        const price = parseInt(card.dataset.price, 10);

        checkbox.addEventListener('change', function() {
            card.classList.toggle('selected', this.checked);
            if (this.checked) {
                addonsTotal += price;
            } else {
                addonsTotal -= price;
            }
            updateOrderSummary();
            updateOfferValueStack();
        });
    });

    function updateOrderSummary() {
        const addonsEl = document.getElementById('addons-summary');
        const totalEl = document.getElementById('total-amount');
        const mobileTotal = document.getElementById('mobile-total');
        const completeBtn = document.getElementById('complete-purchase');

        const total = basePrice + addonsTotal;

        if (addonsEl) addonsEl.textContent = addonsTotal === 0 ? '₹0' : '₹' + addonsTotal;
        if (totalEl) totalEl.textContent = '₹' + total;
        if (mobileTotal) mobileTotal.textContent = '' + total;
        if (completeBtn) completeBtn.textContent = 'Complete Purchase ₹' + total;
    }

    function updateOfferValueStack() {
        const breakdownUl = document.getElementById('offer-breakdown');
        const totalValueEl = document.getElementById('offer-total-value');
        const priceStruckEl = document.getElementById('offer-price-struck');
        const priceNowEl = document.getElementById('offer-price-now');
        if (!breakdownUl) return;

        var totalValue = baseTotalValue;

        breakdownUl.querySelectorAll('.addon-breakdown-item').forEach(function(el) { el.remove(); });

        document.querySelectorAll('.addon-card .addon-checkbox:checked').forEach(function(checkbox) {
            var card = checkbox.closest('.addon-card');
            var value = parseInt(card.dataset.value || 0, 10);
            var price = parseInt(card.dataset.price || 0, 10);
            var name = card.dataset.name || (card.querySelector('h3') ? card.querySelector('h3').textContent : 'Add-on');
            totalValue += value;
            var li = document.createElement('li');
            li.className = 'addon-breakdown-item';
            li.innerHTML = '<span class="breakdown-name">' + name + '</span><span class="breakdown-price"><span class="price-old"><s>₹' + value + '</s></span> <span class="price-new">₹' + price + '</span></span>';
            breakdownUl.appendChild(li);
        });

        var todayPrice = basePrice + addonsTotal;

        if (totalValueEl) totalValueEl.textContent = '₹' + totalValue.toLocaleString('en-IN');
        if (priceStruckEl) priceStruckEl.textContent = '₹' + totalValue.toLocaleString('en-IN');
        if (priceNowEl) priceNowEl.textContent = '₹' + todayPrice;
    }

    // Form submit - send to Google Sheet via POST, then redirect to thank you page
    document.getElementById('love-form').addEventListener('submit', function(e) {
        e.preventDefault();
        var form = e.target;
        var submitBtn = form.querySelector('button[type="submit"]');

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Submitting...';
        }

        var total = basePrice + addonsTotal;
        var orderId = '#' + Math.floor(60000 + Math.random() * 40000);

        var addonsList = [];
        document.querySelectorAll('.addon-card .addon-checkbox:checked').forEach(function(cb) {
            var card = cb.closest('.addon-card');
            addonsList.push((card.dataset.name || card.querySelector('h3')?.textContent || 'Add-on') + ' (₹' + (card.dataset.price || 0) + ')');
        });

        var formData = {
            fullname: document.getElementById('fullname').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            dob: document.getElementById('dob').value.trim(),
            pob: document.getElementById('pob').value.trim(),
            gender: document.getElementById('gender').value,
            amount: total,
            orderId: orderId,
            addons: addonsList.join(', ') || 'None'
        };

        var scriptUrl = window.SHEET_SCRIPT_URL || '';

        function redirectToThankYou() {
            closeFormModal();
            window.location.href = 'thankYou.html?total=' + total + '&orderId=' + encodeURIComponent(orderId);
        }

        if (!scriptUrl) {
            alert('Script URL missing. Add SHEET_SCRIPT_URL in config.js');
            if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = '✨ Complete Purchase ✨'; }
            return;
        }

        fetch(scriptUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        .then(function(res) { return res.json(); })
        .then(function(data) {
            console.log('Sheet response:', data);
            redirectToThankYou();
        })
        .catch(function(err) {
            console.error('Error:', err);
            redirectToThankYou();
        });
    });

    document.querySelector('.btn-get-more')?.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#addons-section') {
            e.preventDefault();
            document.getElementById('addons-section')?.scrollIntoView({ behavior: 'smooth' });
        }
    });

    document.getElementById('checkout-reveal-btn')?.addEventListener('click', function(e) {
        e.preventDefault();
        openFormModal();
    });

    // Checkout footer countdown timer
    const checkoutMinEl = document.getElementById('checkout-footer-min');
    const checkoutSecEl = document.getElementById('checkout-footer-sec');
    const checkoutFooterContent = document.getElementById('checkout-footer-content');
    const checkoutRevealBtn = document.getElementById('checkout-reveal-btn');

    if (checkoutMinEl && checkoutSecEl) {
        let totalSeconds = 24 * 60;

        function pad(num) {
            return String(num).padStart(2, '0');
        }

        function updateCheckoutTimer() {
            if (totalSeconds <= 0) {
                if (checkoutFooterContent) checkoutFooterContent.style.display = 'none';
                if (checkoutRevealBtn) {
                    checkoutRevealBtn.classList.add('disabled');
                    checkoutRevealBtn.removeAttribute('href');
                }
                return;
            }
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            checkoutMinEl.textContent = pad(minutes);
            checkoutSecEl.textContent = pad(seconds);
            totalSeconds--;
        }

        updateCheckoutTimer();
        setInterval(updateCheckoutTimer, 1000);
    }

    // Proof section auto slider
    const proofTrack = document.querySelector('.proof-slider-track');
    const proofSlides = document.querySelectorAll('.proof-slide');
    const proofPrev = document.querySelector('.proof-slider-prev');
    const proofNext = document.querySelector('.proof-slider-next');

    if (proofTrack && proofSlides.length > 0) {
        let proofIndex = 0;
        const totalSlides = proofSlides.length;

        function goToProofSlide(i) {
            proofIndex = ((i % totalSlides) + totalSlides) % totalSlides;
            proofTrack.style.transform = `translateX(-${proofIndex * 100}%)`;
        }

        proofPrev?.addEventListener('click', () => goToProofSlide(proofIndex - 1));
        proofNext?.addEventListener('click', () => goToProofSlide(proofIndex + 1));

        setInterval(() => goToProofSlide(proofIndex + 1), 4000);
    }
});
