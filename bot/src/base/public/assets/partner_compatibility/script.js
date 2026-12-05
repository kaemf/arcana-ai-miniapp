async function main() {
    const clientCardsToPrint = getQueryParams().client_cards.split('_'),
        havePartner = Boolean(getQueryParams().partner_cards),
        partnerCardsToPrint = havePartner ? getQueryParams().partner_cards.split('_') : 0,
        lang = getQueryParams().lang,
        idForm = getQueryParams().idForm,
        clientCardsNames = clientCardsToPrint.map(card => cards[card].name[lang]),
        partnerCardsNames = havePartner ? partnerCardsToPrint.map(card => cards[card].name[lang]) : 0,

        client = document.querySelector('.client'),
        partner = document.querySelector('.partner'),

        buttonNext = document.querySelector('.button-next-container'),
        closeButton = document.querySelector('.close-button-viewer'),
        closeWebButton = document.querySelector('.close-web-container'),

        clientCard = {
            first : client.querySelector('.first'),
            second : client.querySelector('.second'),
            third : client.querySelector('.third')
        },

        partnerCard = {
            first : partner.querySelector('.first'),
            second : partner.querySelector('.second'),
            third : partner.querySelector('.third')
        },
    
        flipContainer = document.querySelectorAll('.flip-container'),
    
        gpt = document.querySelector('.gpt'),
        gptBackground = document.querySelector('.gpt-background'),
        gptContent = gpt.querySelector('.content'),
        gptContainer = document.querySelector('.gpt-shell-container'),
        _quatters = document.querySelector('.quatters-in-gpt'),
        loader = document.querySelector('.loader-container'),
        viewer = document.querySelector('.viewer');
    
    let alreadyClicked = false, cardLoaded = false, oneOfCardsClicked = false;
    
    document.querySelector('.click-a-card').innerHTML = _titles.yourself[lang];
    buttonNext.querySelector('.text').innerHTML = havePartner ? _rootButtons.toPartnerCard[lang] : _rootButtons.toSummary[lang];
    
    clientCard.first.querySelector('.title').innerHTML = cards[clientCardsToPrint[0]].name[lang];
    clientCard.second.querySelector('.title').innerHTML = cards[clientCardsToPrint[1]].name[lang];
    clientCard.third.querySelector('.title').innerHTML = cards[clientCardsToPrint[2]].name[lang];
    
    clientCard.first.querySelector('.back img').src = cards[clientCardsToPrint[0]].photo;
    clientCard.second.querySelector('.back img').src = cards[clientCardsToPrint[1]].photo;
    clientCard.third.querySelector('.back img').src = cards[clientCardsToPrint[2]].photo;


    if (havePartner){
        partnerCard.first.querySelector('.title').innerHTML = cards[partnerCardsToPrint[0]].name[lang];
        partnerCard.second.querySelector('.title').innerHTML = cards[partnerCardsToPrint[1]].name[lang];
        partnerCard.third.querySelector('.title').innerHTML = cards[partnerCardsToPrint[2]].name[lang];
        
        partnerCard.first.querySelector('.back img').src = cards[partnerCardsToPrint[0]].photo;
        partnerCard.second.querySelector('.back img').src = cards[partnerCardsToPrint[1]].photo;
        partnerCard.third.querySelector('.back img').src = cards[partnerCardsToPrint[2]].photo;
    }
    
    buttonNext.style.top = client.getBoundingClientRect().bottom + 'px';
    client.style.transform = `translate(0px, 0px)`;

    setTimeout(() => {
        client.querySelectorAll('.flip-container').forEach((container, index) => {
            setTimeout(() => {
                container.classList.toggle('flip');
                container.closest('.card-container').style.color = 'white';
                container.querySelector('.back img').style.boxShadow = '0px 0px 52px 0px rgba(51, 51, 51, 0)';
                container.classList.toggle('anim-card-clickable');
            }, 300 * index);
        })
    }, 600)

    setTimeout(() => {
        client.style.transform = `translate(0px, -40px)`;
        document.querySelector('.click-a-card').style.opacity = 1;
        document.querySelector('.click-a-card').style.transform = 'translate(0px, 0px)';
        cardLoaded = true;
    }, 1600)

    setTimeout(() => {
        buttonNext.style.transform = 'translate(0px, 0px)';
        buttonNext.style.opacity = 1;
    }, 1800);
    
    gpt.addEventListener('scroll', () => {
        if (gpt.scrollTop > 20) {
            _quatters.style.opacity = 0;
        }
        else _quatters.style.opacity = 1;
    })

    buttonNext.addEventListener('click', () => {
        if (!alreadyClicked && havePartner){
            client.style.opacity = 0;
            buttonNext.style.transform = 'translate(0px, 30px)';
            buttonNext.style.opacity = 0;
            document.querySelector('.click-a-card').style.opacity = 0;
            document.querySelector('.click-a-card').style.transform = 'translate(0px, 20px)';
    
            setTimeout(() => {
                partner.style.transform = `translate(0px, 0px)`;
            }, 300);

            setTimeout(() => {
                partner.querySelectorAll('.flip-container').forEach((container, index) => {
                    setTimeout(() => {
                        container.classList.toggle('flip');
                        container.closest('.card-container').style.color = 'white';
                        container.querySelector('.back img').style.boxShadow = '0px 0px 52px 0px rgba(51, 51, 51, 0)';
                        container.classList.toggle('anim-card-clickable');
                    }, 300 * index);
                })
            }, 600)
            
            setTimeout(() => {
                document.querySelector('.click-a-card').innerHTML = _titles.partner[lang];
                document.querySelector('.click-a-card').style.opacity = 1;
                document.querySelector('.click-a-card').style.transform = 'translate(0px, 0px)';

                partner.style.transform = `translate(0px, -40px)`;
                buttonNext.querySelector('.text').innerHTML = _rootButtons.toSummary[lang];
                cardLoaded = true;
                alreadyClicked = true;
            }, 1600)

            setTimeout(() => {
                buttonNext.style.transform = 'translate(0px, 0px)';
                buttonNext.style.opacity = 1;
            }, 1800)
        }
        else {
            client.style.opacity = 0;
            partner.style.opacity = 0;
            buttonNext.style.transform = 'translate(0px, 1000px)';
            document.querySelector('.click-a-card').style.opacity = 0;
            document.querySelector('.click-a-card').style.transform = 'translate(0px, 20px)';

            data = {
                userId: getQueryParams().userId,
                text: "Что дальше?",
                keyboard: partnerCompatibilityKeyboard(lang),
                state: "PartnerCompatibilityEndRoot"
            }

            setTimeout(async () => {
                const gptSizes = gpt.getBoundingClientRect();
                gptContainer.style.transform = `translate(0px, 0px)`;
                gptBackground.style.height = `${gptSizes.height}px`;
                gptBackground.style.width = `${gptSizes.width}px`;
                gptBackground.style.left = `${gptSizes.left}px`;
                const gptAnswer = await getGPTAnswerById(idForm);
                if (gptAnswer) typeText(gptContent, gptAnswer.gpt, true, data);
                else {
                    loader.style.opacity = 1;
                    loader.style.visibility = 'visible';
                    const _getGptAnswer = await getGPTAnswer(GPTPrompt(clientCardsNames.join(', '), partnerCardsNames.join(', ')), havePartner);
                    await writeNewGPTAnswer(idForm, _getGptAnswer);
                    loader.style.opacity = 0;
                    loader.style.visibility = 'hidden';
                    typeText(gptContent, _getGptAnswer, true, data);
                }
            }, 600);

            setTimeout(() => {
                console.warn(gptContainer.getBoundingClientRect())
                gptBackground.style.opacity = 1;
                _quatters.style.opacity = 1;
                closeButton.style.opacity = 1;
            }, 1000);
        }
    })
    
    flipContainer.forEach((container) => {
        container.addEventListener('click', () => {
            if (cardLoaded){
                if (!oneOfCardsClicked) {
                    viewer.style.opacity = 1;
                    viewer.style.visibility = 'visible';
                    typeText(document.querySelector('.text-content-of-viewer'), content[container.getAttribute('role')][container.getAttribute('number')])
                    oneOfCardsClicked = true;
                }
                else {
                    oneOfCardsClicked = false;
                    viewer.style.opacity = 0;
                    viewer.style.visibility = 'hidden';
                    recreateDOM();
                }
            }
        })
    })

    closeButton.addEventListener('click', () => {
        viewer.style.opacity = 0;
        viewer.style.visibility = 'hidden';
        oneOfCardsClicked = false;
        recreateDOM();
    })

    closeWebButton.addEventListener('click', () => {
        Telegram.WebApp.close();
    })
}

if (getQueryParams().userId && getQueryParams().lang && getQueryParams().client_cards) {
    main();
}
