// Minimal theme JS for the HH starter theme.
// Updates the header cart count after AJAX add-to-cart calls.

(function () {
  'use strict';

  async function refreshCartCount() {
    try {
      const res = await fetch(window.Shopify ? '/cart.js' : '/cart.js', {
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return;
      const cart = await res.json();
      document.querySelectorAll('[data-cart-count]').forEach((el) => {
        el.textContent = cart.item_count;
      });
    } catch (e) {
      /* no-op */
    }
  }

  // Progressive enhancement: intercept product form submits to add via AJAX.
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (form.getAttribute('action') !== '/cart/add' && !form.querySelector('[name="add"]')) {
      return;
    }
    // Only enhance product add-to-cart forms.
    if (!form.querySelector('button[name="add"]')) return;

    event.preventDefault();
    const button = form.querySelector('button[name="add"]');
    if (button) button.disabled = true;

    try {
      const res = await fetch('/cart/add.js', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        await refreshCartCount();
      }
    } finally {
      if (button) button.disabled = false;
    }
  });
})();
