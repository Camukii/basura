//Dark Mode Switch --------------------------------------------------------->

let darkMode = localStorage.getItem('darkMode');

const themeSwitch = document.getElementById('theam-switch');

const enableDarkMode = () => {
    document.body.classList.add('darkmode');
    localStorage.setItem('darkMode', 'active');
};

const disableDarkMode = () => {
    document.body.classList.remove('darkmode');
    localStorage.removeItem('darkMode');
};

if (darkMode === 'active') {
    enableDarkMode();
}

if (themeSwitch) {
    themeSwitch.addEventListener('click', () => {
        darkMode = localStorage.getItem('darkMode');

        if (darkMode !== 'active') {
            enableDarkMode();
        } else {
            disableDarkMode();
        }
    });
}

//showSidebar --------------------------------------------------------------->

function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    }
}

function hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.remove('is-open');
        document.body.style.overflow = '';
    }
}

//Search toggle ------------------------------------------------------------->

const searchForm = document.querySelector('.search-form');
const searchInput = document.getElementById('search-input');
const searchToggle = document.getElementById('search-toggle');
const searchPanel = document.getElementById('search-panel');

if (searchForm && searchInput && searchToggle && searchPanel) {
    const openSearch = () => {
        searchPanel.classList.add('is-open');
        searchPanel.setAttribute('aria-hidden', 'false');
        searchToggle.setAttribute('aria-expanded', 'true');
        searchToggle.setAttribute('aria-label', 'Close search');
        window.setTimeout(() => searchInput.focus(), 180);
    };

    const closeSearch = () => {
        searchPanel.classList.remove('is-open');
        searchPanel.setAttribute('aria-hidden', 'true');
        searchToggle.setAttribute('aria-expanded', 'false');
        searchToggle.setAttribute('aria-label', 'Open search');
    };

    searchToggle.addEventListener('click', () => {
        const isOpen = searchPanel.classList.contains('is-open');

        if (isOpen) {
            closeSearch();
        } else {
            openSearch();
        }
    });

    searchForm.addEventListener('submit', (event) => {
        if (searchInput.value.trim() === '') {
            event.preventDefault();
            searchInput.focus();
        }
    });

    document.addEventListener('click', (event) => {
        const clickedInsideSearch = searchPanel.contains(event.target);
        const clickedToggle = searchToggle.contains(event.target);

        if (!clickedInsideSearch && !clickedToggle) {
            closeSearch();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && searchPanel.classList.contains('is-open')) {
            closeSearch();
            searchToggle.focus();
        }
    });
}

//Login / Signup page slide transition ------------------------------------->

const accountPageBody = document.querySelector('.account-page');
const accountPageLinks = document.querySelectorAll('.account-page-link');
const accountTransitionStorageKey = 'account-page-transition';

if (accountPageBody) {
    const savedTransition = sessionStorage.getItem(accountTransitionStorageKey);

    if (savedTransition === 'enter-from-right' || savedTransition === 'enter-from-left') {
        accountPageBody.classList.add(savedTransition);

        requestAnimationFrame(() => {
            accountPageBody.classList.add('account-page-ready');

            requestAnimationFrame(() => {
                accountPageBody.classList.remove(savedTransition);
            });
        });

        sessionStorage.removeItem(accountTransitionStorageKey);
    } else {
        accountPageBody.style.setProperty('--account-screen-position', '100%');
        accountPageBody.classList.add('account-page-ready');
    }

    accountPageLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');

            if (!href) {
                return;
            }

            event.preventDefault();

            const isGoingToSignup = href.toLowerCase().includes('signup');
            const exitClass = isGoingToSignup ? 'account-exit-to-left' : 'account-exit-to-right';
            const nextEntry = isGoingToSignup ? 'enter-from-right' : 'enter-from-left';

            sessionStorage.setItem(accountTransitionStorageKey, nextEntry);

            void accountPageBody.offsetWidth;
            accountPageBody.classList.add(exitClass);

            window.setTimeout(() => {
                window.location.href = href;
            }, 480);
        });
    });
}

// Studio ratings ----------------------------------------------------------->

const categoryButtons = document.querySelectorAll('.btn-news-categorie [data-category]');
const filterableNewsCards = document.querySelectorAll('.news-card[data-tags]');
const masonryNewsContainer = document.querySelector('.news-masonry-grid');
const masonryGalleryContainers = document.querySelectorAll('[data-mason-grid]');
let activeCategory = '';

const refreshNewsMasonry = () => {
    if (window.MasonIt && masonryNewsContainer) {
        window.MasonIt.refresh(masonryNewsContainer);
    }
};

if (window.MasonIt && masonryNewsContainer) {
    window.MasonIt.init(masonryNewsContainer, {
        masonDelay: 80
    });

    masonryNewsContainer.querySelectorAll('img').forEach((image) => {
        if (image.complete) {
            return;
        }

        image.addEventListener('load', refreshNewsMasonry, { once: true });
        image.addEventListener('error', refreshNewsMasonry, { once: true });
    });
}

if (window.MasonIt && masonryGalleryContainers.length > 0) {
    window.MasonIt.init(masonryGalleryContainers, {
        masonDelay: 80
    });

    masonryGalleryContainers.forEach((container) => {
        container.querySelectorAll('img').forEach((image) => {
            if (image.complete) {
                return;
            }

            const refreshGalleryMasonry = () => {
                window.MasonIt.refresh(container);
            };

            image.addEventListener('load', refreshGalleryMasonry, { once: true });
            image.addEventListener('error', refreshGalleryMasonry, { once: true });
        });
    });
}

categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selectedCategory = button.dataset.category;
        activeCategory = activeCategory === selectedCategory ? '' : selectedCategory;

        categoryButtons.forEach((item) => {
            item.classList.toggle('is-active', item.dataset.category === activeCategory);
        });

        filterableNewsCards.forEach((card) => {
            const tags = (card.dataset.tags || '')
                .split(',')
                .map((tag) => tag.trim());

            const shouldShow = !activeCategory || activeCategory === 'all' || tags.includes(activeCategory);
            card.classList.toggle('is-hidden', !shouldShow);
        });

        refreshNewsMasonry();
    });
});

const ratingGroups = document.querySelectorAll('.rating[data-studio]');

ratingGroups.forEach((group) => {
    const studioKey = group.dataset.studio;
    const inputs = group.querySelectorAll('.rating-stars input');
    const ratingValue = group.querySelector('.rating-value');

    const savedRating = localStorage.getItem(`studio-rating-${studioKey}`);

    if (savedRating) {
        const selectedInput = group.querySelector(
            `input[value="${savedRating}"]`
        );

        if (selectedInput) {
            selectedInput.checked = true;
        }

        if (ratingValue) {
            ratingValue.innerText = `Your rating: ${savedRating}/5`;
        }
    }

    inputs.forEach((input) => {
        input.addEventListener('change', () => {
            const selectedValue = input.value;

            localStorage.setItem(
                `studio-rating-${studioKey}`,
                selectedValue
            );

            if (ratingValue) {
                ratingValue.innerText = `Your rating: ${selectedValue}/5`;
            }
        });
    });
});

//Member slider ------------------------------------------------------------->

const memberSlider = document.querySelector('[data-slider="members"]');

if (memberSlider) {
    const track = memberSlider.querySelector('.member-slider-track');
    const slides = Array.from(memberSlider.querySelectorAll('.member-slide'));
    const prevButton = memberSlider.querySelector('.member-slider-btn-prev');
    const nextButton = memberSlider.querySelector('.member-slider-btn-next');
    let currentIndex = 0;

    const getSlidesPerView = () => {
        return window.innerWidth <= 1024 ? 1 : 3;
    };

    const updateMemberSlider = () => {
        const slidesPerView = getSlidesPerView();
        const maxIndex = Math.max(0, slides.length - slidesPerView);
        const slideWidth = slides[0]?.getBoundingClientRect().width ?? 0;
        const gap = slides.length > 1
            ? slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().right
            : 0;

        currentIndex = Math.min(currentIndex, maxIndex);

        if (track) {
            track.style.transform = `translateX(-${currentIndex * (slideWidth + gap)}px)`;
        }

        if (prevButton) {
            prevButton.disabled = currentIndex === 0;
        }

        if (nextButton) {
            nextButton.disabled = currentIndex >= maxIndex;
        }
    };

    prevButton?.addEventListener('click', () => {
        currentIndex = Math.max(0, currentIndex - 1);
        updateMemberSlider();
    });

    nextButton?.addEventListener('click', () => {
        const maxIndex = Math.max(0, slides.length - getSlidesPerView());
        currentIndex = Math.min(maxIndex, currentIndex + 1);
        updateMemberSlider();
    });

    window.addEventListener('resize', updateMemberSlider);
    updateMemberSlider();
}

//Singup Validation --------------------------------------------------------->

const form = document.getElementById('signup-form');
const firstname_input = document.getElementById('firstname-input');
const email_input = document.getElementById('email-input');
const password_input = document.getElementById('password-input');
const repeat_password_input = document.getElementById('repeat-password-input');
const firstname_error = document.getElementById('firstname-error');
const email_error = document.getElementById('email-error');
const password_error = document.getElementById('password-error');
const repeat_password_error = document.getElementById('repeat-password-error');

if (form) {
    form.addEventListener('submit', (e) => {
        let hasErrors = false;

        if (firstname_input && repeat_password_input) {
            hasErrors = getSignupFormErrors(
                firstname_input.value.trim(),
                email_input.value.trim(),
                password_input.value,
                repeat_password_input.value
            );
        } else {
            hasErrors = getLoginFormErrors(
                email_input.value.trim(),
                password_input.value
            );
        }

        if (hasErrors) {
            e.preventDefault();
        }
    });
}

function setFieldError(input, errorElement, message) {
    input.parentElement.classList.add('incorrect');
    errorElement.innerText = message;
}

function clearFieldError(input, errorElement) {
    input.parentElement.classList.remove('incorrect');
    errorElement.innerText = '';
}

function getSignupFormErrors(firstname, email, password, repeatPassword) {
    let hasErrors = false;

    if (firstname_input && firstname_error) {
        clearFieldError(firstname_input, firstname_error);
    }
    if (email_input && email_error) {
        clearFieldError(email_input, email_error);
    }
    if (password_input && password_error) {
        clearFieldError(password_input, password_error);
    }
    if (repeat_password_input && repeat_password_error) {
        clearFieldError(repeat_password_input, repeat_password_error);
    }

    if (firstname === '' || firstname == null) {
        setFieldError(firstname_input, firstname_error, 'Firstname is required');
        hasErrors = true;
    }

    if (email === '' || email == null) {
        setFieldError(email_input, email_error, 'Email is required');
        hasErrors = true;
    }

    if (password === '' || password == null) {
        setFieldError(password_input, password_error, 'Password is required');
        hasErrors = true;
    } else if (password.length < 8) {
        setFieldError(password_input, password_error, 'Password must have at least 8 characters');
        hasErrors = true;
    }

    if (repeatPassword === '' || repeatPassword == null) {
        setFieldError(repeat_password_input, repeat_password_error, 'Repeated password is required');
        hasErrors = true;
    } else if (password !== repeatPassword) {
        setFieldError(repeat_password_input, repeat_password_error, 'Passwords do not match');
        repeat_password_input.parentElement.classList.add('incorrect');
        hasErrors = true;
    }

    return hasErrors;
}

function getLoginFormErrors(email, password) {
    let hasErrors = false;

    if (email_input && email_error) {
        clearFieldError(email_input, email_error);
    }
    if (password_input && password_error) {
        clearFieldError(password_input, password_error);
    }

    if (email === '' || email == null) {
        setFieldError(email_input, email_error, 'Email is required');
        hasErrors = true;
    }

    if (password === '' || password == null) {
        setFieldError(password_input, password_error, 'Password is required');
        hasErrors = true;
    }

    return hasErrors;
}

const allInputs = [
    { input: firstname_input, error: firstname_error },
    { input: email_input, error: email_error },
    { input: password_input, error: password_error },
    { input: repeat_password_input, error: repeat_password_error }
];

allInputs.forEach(({ input, error }) => {
    if (!input || !error) {
        return;
    }

    input.addEventListener('input', () => {
        clearFieldError(input, error);
    });
});
