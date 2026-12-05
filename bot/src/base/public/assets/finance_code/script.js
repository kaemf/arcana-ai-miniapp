async function main() {
    const cardToPrint = getQueryParams().cards.split('_'),
        lang = getQueryParams().lang,

        flipContainer = document.querySelectorAll('.flip-container'),
        containerOne = document.querySelector('.first'),
        containerTwo = document.querySelector('.second'),
        containerThree = document.querySelector('.third'),
        clickACard = document.querySelector('.click-a-card'),

        titleF = containerOne.querySelector('.title'),
        titleS = containerTwo.querySelector('.title'),
        titleT = containerThree.querySelector('.title'),
        cardsContainer = document.querySelector('.cards'),

        imageF = containerOne.querySelector('.back img'),
        imageS = containerTwo.querySelector('.back img'),
        imageT = containerThree.querySelector('.back img'),

        privilage = document.querySelectorAll('.permanent-item'),
        textViewer = document.querySelector('.text-viewer'),
        code = document.querySelector('.code-container');

    const positionIndex = {
        "left": 0,
        "center": 1,
        "right": 2
    }

    document.querySelector('.click-a-card').innerHTML = titles[lang];
    document.querySelector('.code-title').innerHTML = _financeCodeTitle[lang];

    document.querySelectorAll('.card-type').forEach((card, index) => {
        card.innerHTML = _cardType[index][lang];
    })
    
    titleF.innerHTML = cards[cardToPrint[0]].name[lang];
    titleS.innerHTML = cards[cardToPrint[1]].name[lang];
    titleT.innerHTML = cards[cardToPrint[2]].name[lang];

    imageF.src = cards[cardToPrint[0]].photo;
    imageS.src = cards[cardToPrint[1]].photo;
    imageT.src = cards[cardToPrint[2]].photo;

    for (let i = 0; i < privilage.length; i++) {
        privilage[i].innerHTML = privilageText[i][lang];
    }
    
    setTimeout(() => {
        containerOne.style.transform = 'translate(20px, 0px)';
        containerOne.style.opacity = 1;
        containerTwo.style.transform = 'translate(0px, 20px)';
        containerTwo.style.opacity = 1;
        containerThree.style.transform = 'translate(-20px, 0px)';
        containerThree.style.opacity = 1;

        setTimeout(() => {
            flipContainer.forEach((container, index) => {
                setTimeout(() => {
                    container.classList.toggle('flip');
                    container.closest('.card-container').style.color = 'white';
                    container.classList.toggle('anim-card-clickable');
                }, 300 * index);
            })
        }, 600)

        setTimeout(() => {
            cardsContainer.style.transform = 'translate(0px, -50px)';
        }, 1600);

        setTimeout(() => {
            code.querySelector('.code').innerHTML = `${cardToPrint[0]}-${cardToPrint[1]}-${cardToPrint[2]}`;
            code.style.opacity = 1;
            clickACard.style.transform = 'translate(0px, -20px)';
            clickACard.style.opacity = 1;
            code.style.transform = 'translate(0px, -20px)';
        }, 1800);
    }, 1000);

    flipContainer.forEach(item => {
        item.addEventListener('click', async () => {
            textViewer.style.visibility = 'visible';
            textViewer.style.opacity = 1;

            const DOMType = item.getAttribute('type-position');

            let dataWrite = '';

            textViewer.innerHTML = dataWrite;
            const cardEntry = content[cardToPrint[positionIndex[DOMType]] - 1];
            const localizedEntry = cardEntry[lang] || cardEntry.ru;
            for (let i = 0; i < 3; i++) {
                dataWrite += `<div class="sub-category ${i % 2 === 0 ? 's' : 'f'}">${localizedEntry[DOMType][i]}</div>`
            }
            textViewer.innerHTML = `
                <img src="./source/decor/close.webp" alt="" class="close-button-viewer">
                <div class="text-content-of-viewer">
                    <div class="category">
                        ${dataWrite}
                    </div>
                </div>
            `

            document.querySelectorAll('.sub-category').forEach((item, index) => {
                setTimeout(() => {
                    item.style.transform = isElementInViewport(item) ? 'translate(0px, 0px)' : item.classList[1] === 'f' ? 'translate(-50px, 0px)' : 'translate(50px, 0px)';
                    item.style.opacity = isElementInViewport(item) ? 1 : 0;
                }, 500*index);

            })

            textViewer.querySelector('div').addEventListener('scroll', () => {
                document.querySelectorAll('.sub-category').forEach((item) => {
                    const isVisible = isElementInViewportWhileScrolling(item, textViewer.querySelector('div'));
                    item.style.transform = isVisible ? 'translate(0px, 0px)' : item.classList[1] === 'f' ? 'translate(-50px, 0px)' : 'translate(50px, 0px)';
                    item.style.opacity = isVisible ? 1 : 0;
                });
            })

            const _actualUserData = (await getData(getQueryParams().userId)).value;

            if (_actualUserData.state === 'FinanceCodeRespondDateBirthday') {
                setTimeout(async () => {
                    await SendBotMessage(
                        getQueryParams().userId,
                        sendMessageText[lang],
                        'EndFinanceCodeRoot',
                        endRootButtons(lang)
                    )
                }, 1000);
            }
        })
    });

    document.addEventListener('click', (event) => {
        if ((document.querySelector('.category').contains(event.target) && !document.querySelector('.sub-category').contains(event.target)) || document.querySelector('.close-button-viewer').contains(event.target)) {
            textViewer.style.visibility = 'hidden';
            textViewer.style.opacity = 0;
        }
    })

    document.querySelector('.close-button-viewer').addEventListener('click', (event) => {
        textViewer.style.visibility = 'hidden';
        textViewer.style.opacity = 0;
    })
}

if (getQueryParams().userId && getQueryParams().lang && getQueryParams().cards) {
    main();
}