// Mobile navigation menu
const menuBtn = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        menuBtn.setAttribute(
            'aria-expanded',
            mobileNav.classList.contains('open')
        );
    });
}

// Quick estimate service tabs
document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach((item) => {
            item.classList.remove('active');
        });

        tab.classList.add('active');

        const type = document.querySelector('#serviceType');
        if (type) {
            type.value = tab.dataset.type || tab.textContent.trim();
        }
    });
});

// Static demo forms
document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const message =
            form.querySelector('.form-message') ||
            form.parentElement.querySelector('.form-message');

        if (message) {
            message.textContent =
                form.dataset.success ||
                'Thank you! Your request has been received. Our team will contact you shortly.';
            message.style.display = 'block';
        }

        form.reset();
    });
});

// Automatically update the copyright year
document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
});


// Roadline login page interactions (front-end demo only).
const roadlineLoginForm = document.querySelector('#roadlineLoginForm');
if (roadlineLoginForm) {
    const passwordInput = document.querySelector('#loginPassword');
    const togglePassword = document.querySelector('#togglePassword');
    const loginFeedback = document.querySelector('#loginFeedback');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const showing = passwordInput.type === 'text';
            passwordInput.type = showing ? 'password' : 'text';
            togglePassword.textContent = showing ? 'Show' : 'Hide';
            togglePassword.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
        });
    }

    roadlineLoginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        // Demo flow: after clicking Login, return to the Roadline home page.
        window.location.href = 'index.html';
    });
}
