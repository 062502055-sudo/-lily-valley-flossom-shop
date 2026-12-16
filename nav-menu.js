(function () {
    var cartBadges = document.querySelectorAll('.cart-link .cart-count');

    function updateCartBadges() {
        var itemCount = 0;
        var cart;

        try {
            var savedCart = window.localStorage.getItem('lilyValleyCart');
            cart = savedCart === null ? [] : JSON.parse(savedCart);
            if (!Array.isArray(cart)) {
                throw new Error('Data keranjang tidak valid.');
            }

            for (var i = 0; i < cart.length; i++) {
                if (!cart[i] || !Number.isSafeInteger(cart[i].quantity) || cart[i].quantity < 1) {
                    throw new Error('Data jumlah keranjang tidak valid.');
                }
                itemCount += cart[i].quantity;
            }
        } catch (error) {
            cartBadges.forEach(function (badge) {
                badge.textContent = '!';
                badge.setAttribute('aria-label', 'Keranjang tidak dapat dibaca');
                badge.title = error.message;
                badge.closest('.cart-link').setAttribute('aria-label', 'Keranjang tidak dapat dibaca');
            });
            return;
        }

        cartBadges.forEach(function (badge) {
            badge.textContent = String(itemCount);
            badge.setAttribute('aria-label', itemCount + ' item');
            badge.removeAttribute('title');
            badge.closest('.cart-link').setAttribute('aria-label', 'Buka keranjang, ' + itemCount + ' item');
        });
    }

    updateCartBadges();
    window.addEventListener('storage', updateCartBadges);

    var dropdown = document.querySelector('.nav-more');
    if (!dropdown) return;

    var toggle = dropdown.querySelector('.nav-more-toggle');
    var menu = dropdown.querySelector('.nav-more-menu');

    function closeMenu(returnFocus) {
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
        var shouldOpen = menu.hidden;
        menu.hidden = !shouldOpen;
        toggle.setAttribute('aria-expanded', String(shouldOpen));
    });

    document.addEventListener('click', function (event) {
        if (!dropdown.contains(event.target) && !menu.hidden) {
            closeMenu(false);
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !menu.hidden) {
            closeMenu(true);
        }
    });

    menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) {
            closeMenu(false);
        }
    });
})();
