const cardsContainer = document.querySelector('.cards'),
    lang = getQueryParams().lang,
    filter = document.querySelector('.filter'),
    title = document.querySelector('.click-a-card'),
    modalTitle = document.querySelector('.overlay-title'),
    modalIm = document.getElementById('modal-img'),
    overlay = document.querySelector('.viewer'),
    overlayImage = document.querySelector('.overlay-image-container'),
    background = document.querySelector('.crystals-background'),
    filterButtons = document.querySelectorAll('.categories-button'),
    filterOverlay = document.querySelector('.filter-overlay'),
    loader = document.querySelector('.loader-container'),
    mainContainer = document.querySelector('.container'),
    overlayContainer = document.querySelector('.overlay-container'),
    buttons = document.querySelector('.overlay-content'),
    closeButton = document.querySelector('.close-button-viewer'),
    privilage = document.querySelectorAll('.permanent-item'),
    simpleItem = document.querySelectorAll('.item-child'),
    contentByButtons = document.querySelector('.content-by-buttons'),
    meditations = document.querySelector('.meditation'),
    details = document.querySelector('.detail'),
    titleFilter = document.querySelector('.filter-title'),
    internalContent = document.querySelector('.internal-content');

let active = false, filterWindowsOpened = false, zoomImageInViewer = false, oneOfButtonCategoriesOpened = false, choosedCategories = [];

title.innerHTML = titles[lang];
filter.innerHTML = _filter[lang];
meditations.innerHTML = _meditations[lang];
details.innerHTML = _details[lang];
titleFilter.setAttribute('title', _titleInFilter[lang]);
document.querySelectorAll('.categories-button').forEach((button) => {
    button.innerHTML = _filterBottons[button.getAttribute('type')][lang];
})

isApple() ? filter.style.paddingBottom = '40px' : 0;

function renderGalleryCards(selectedCategories) {
    cardsContainer.textContent = '';
    const fragment = document.createDocumentFragment();
    const showAll = !selectedCategories.length;

    for (let i = 1; i <= 78; i++) {
        if (!showAll && !selectedCategories.includes(cards[i].typeOfArcane)) {
            continue;
        }
        const cardEl = document.createElement('div');
        cardEl.className = 'card';

        const imgEl = document.createElement('img');
        imgEl.className = 'image-content';
        imgEl.setAttribute('index', String(i));
        imgEl.src = cards[i].photo;
        imgEl.alt = cards[i].name[lang] || `Card ${i}`;
        imgEl.loading = 'lazy';
        imgEl.addEventListener('click', () => cardOpen(imgEl));

        const titleEl = document.createElement('div');
        titleEl.className = 'title';
        titleEl.textContent = cards[i].name[lang] || '';

        cardEl.appendChild(imgEl);
        cardEl.appendChild(titleEl);
        fragment.appendChild(cardEl);
    }

    cardsContainer.appendChild(fragment);
}

renderGalleryCards(choosedCategories);

meditations.addEventListener('click', () => {
    const botUsername = getQueryParams().bot;
    if (botUsername) {
        window.location.href = `https://t.me/${encodeURIComponent(botUsername)}?start=instruction_redirect_meditation`;
    }
    if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.close();
    }
});

filter.addEventListener('click', () => {
    if (!filterWindowsOpened) {
        filter.style.boxShadow = '1px 1px 7px 3px #D252CF';
        filter.style.textShadow = '1px 1px 7px #D252CF';
        setTimeout(() => {
            document.body.style.overflow = 'hidden';
            filterOverlay.style.visibility = 'visible';
            filterOverlay.style.opacity = 1;
            filterWindowsOpened = true;
            filter.style.boxShadow = '';
            filter.style.textShadow = '';
        }, 300);
    }
})

filterOverlay.addEventListener('click', (event) => {
    if (filterWindowsOpened && !document.querySelector('.filter-container').contains(event.target)) {
        filterOverlay.style.visibility = 'hidden';
        filterOverlay.style.opacity = 0;
        document.body.style.overflowY = 'auto';
        filterWindowsOpened = false;
    }
})

modalIm.addEventListener('click', () => {
    if (!zoomImageInViewer) {
        modalIm.style.transform = 'scale(1.2) translate(0px, 20px)';
        modalIm.style.zIndex = 1000;
        zoomImageInViewer = true;
        if (overlayContainer.scrollTop > 0){
            overlayContainer.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        overlayContainer.style.overflowY = 'hidden';
    }
    else {
        modalIm.style.transform = 'scale(1)';
        modalIm.style.zIndex = 6;
        zoomImageInViewer = false;
        overlayContainer.style.overflowY = 'auto';
    }
})

closeButton.addEventListener('click', () => {
    if (active){
        overlay.style.visibility = 'hidden';
        overlay.style.opacity = 0;
        modalIm.style.transform = 'scale(0)';
        document.body.style.overflow = 'auto';
        overlayContainer.style.overflowY = 'hidden';
        zoomImageInViewer = false;
        active = false;
    }
})

function cardOpen(card){
    if (!active) {
        loader.style.opacity = '1';
        loader.style.visibility = 'visible';
        overlay.style.visibility = 'visible';
        overlay.style.opacity = '1';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        document.body.style.overflow = 'hidden';
        modalIm.src = cards[card.getAttribute('index')][`photoDesc_${CheckLanguageSupport(lang)}`];
        modalIm.onload = () => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            requestAnimationFrame(() => {
                modalIm.style.transform = 'scale(1)';
                overlayContainer.style.overflowY = 'auto';
                buttons.innerHTML = content;
                buttons.style.visibility = 'visible';
                buttons.style.opacity = 1;
            })
        }
        active = true;
    }
}

filterButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        if (!choosedCategories.includes(button.getAttribute('type'))){
            button.style.background = 'linear-gradient(90deg, #2AD0CA, #D252CF)';
            choosedCategories.push(button.getAttribute('type'));

            button.style.transform = 'scale(1.2)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 100);

            renderGalleryCards(choosedCategories);
        }
        else {
            button.style.background = 'transparent'
            choosedCategories.splice(choosedCategories.indexOf(button.getAttribute('type')), 1);

            button.style.transform = 'scale(0.8)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 120);

            renderGalleryCards(choosedCategories);
        }
    })
})

document.querySelector('.detail').addEventListener('click', () => {
    if (!oneOfButtonCategoriesOpened) {
        overlayContainer.style.overflowY = 'hidden';
        contentByButtons.style.visibility = 'visible';
        contentByButtons.style.opacity = 1;
        modalIm.style.visibility = 'hidden';

        privilage.forEach((item) => {
            item.style.opacity = 0;
        })

        let dataWrite = '';

        for (let i = 0; i < content.length; i++) {
            dataWrite += `<div class="category ${i % 2 === 0 ? 's' : 'f'}">${content[i]}</div>`
        }

        internalContent.innerHTML = dataWrite;

        contentByButtons.style.overflowY = 'auto';

        document.querySelectorAll('.category').forEach((item, index) => {
            setTimeout(() => {
                item.style.transform = isElementInViewport(item) ? 'translate(0px, 0px)' : item.classList[1] === 'f' ? 'translate(-50px, 0px)' : 'translate(50px, 0px)';
                item.style.opacity = isElementInViewport(item) ? 1 : 0;
            }, 500*index);

        })

        contentByButtons.addEventListener('scroll', () => {
            document.querySelectorAll('.category').forEach((item) => {
                const isVisible = isElementInViewportWhileScrolling(item, contentByButtons);
                item.style.transform = isVisible ? 'translate(0px, 0px)' : item.classList[1] === 'f' ? 'translate(-50px, 0px)' : 'translate(50px, 0px)';
                item.style.opacity = isVisible ? 1 : 0;
            });
        })

        oneOfButtonCategoriesOpened = true;
    }
})

contentByButtons.addEventListener('click', (event) => {
    if (!document.querySelector('.internal-content').contains(event.target)) {
        modalIm.style.visibility = 'visible';
        overlayContainer.style.overflowY = 'auto';
        contentByButtons.style.visibility = 'hidden';
        contentByButtons.style.opacity = 0;
        oneOfButtonCategoriesOpened = false;

        privilage.forEach((item) => {
            item.style.opacity = 1;
        })
    }
})