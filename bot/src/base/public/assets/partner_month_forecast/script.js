async function main() {
    const clientCardsToPrint = getQueryParams().client_cards.split('_'),
        havePartner = Boolean(getQueryParams().partner_cards),
        // partnerCardsToPrint = havePartner ? getQueryParams().partner_cards.split('_') : 0,
        lang = getQueryParams().lang,
        clientCardsNames = clientCardsToPrint.map(card => cards[card].name[lang]),

        client = document.querySelector('.cards'),

        closeButton = document.querySelector('.close-button-viewer'),

        clientCard = {
            first : document.querySelector('.first'),
            second : document.querySelector('.second'),
            third : document.querySelector('.third')
        },
    
        flipContainer = document.querySelectorAll('.flip-container'),
        loader = document.querySelector('.loader-container'),
        viewer = document.querySelector('.viewer');
    
    let cardLoaded = false, oneOfCardsClicked = false;

    const types = {
        left: 0,
        center: 1,
        right: 2
    }

    let answerGPT = {
        left: '',
        center: '',
        right: ''
    }
    
    document.querySelector('.click-a-card').innerHTML = titles[lang];
    
    clientCard.first.querySelector('.title').innerHTML = cards[clientCardsToPrint[0]].name[lang];
    clientCard.second.querySelector('.title').innerHTML = cards[clientCardsToPrint[1]].name[lang];
    clientCard.third.querySelector('.title').innerHTML = cards[clientCardsToPrint[2]].name[lang];
    
    clientCard.first.querySelector('.back img').src = cards[clientCardsToPrint[0]].photo;
    clientCard.second.querySelector('.back img').src = cards[clientCardsToPrint[1]].photo;
    clientCard.third.querySelector('.back img').src = cards[clientCardsToPrint[2]].photo;


    // if (havePartner){
    //     partnerCard.first.querySelector('.title').innerHTML = cards[partnerCardsToPrint[0]].name[lang];
    //     partnerCard.second.querySelector('.title').innerHTML = cards[partnerCardsToPrint[1]].name[lang];
    //     partnerCard.third.querySelector('.title').innerHTML = cards[partnerCardsToPrint[2]].name[lang];
        
    //     partnerCard.first.querySelector('.back img').src = cards[partnerCardsToPrint[0]].photo;
    //     partnerCard.second.querySelector('.back img').src = cards[partnerCardsToPrint[1]].photo;
    //     partnerCard.third.querySelector('.back img').src = cards[partnerCardsToPrint[2]].photo;
    // }
    
    client.style.transform = `translate(0px, 0px)`;

    setTimeout(() => {
        client.querySelectorAll('.flip-container').forEach((container, index) => {
            setTimeout(() => {
                container.classList.toggle('flip');
                container.closest('.card-container').style.color = 'white';
                container.querySelector('.back img').style.boxShadow = '0px 0px 52px 0px rgba(51, 51, 51, 0)';
            }, 300 * index);
        })
    }, 600)

    setTimeout(() => {
        client.style.transform = `translate(0px, -40px)`;
        document.querySelector('.click-a-card').style.opacity = 1;
        document.querySelector('.click-a-card').style.transform = 'translate(0px, -60px)';
        cardLoaded = true;
    }, 1600)
    
    flipContainer.forEach((container) => {
        container.addEventListener('click', async () => {
            if (cardLoaded){
                if (!oneOfCardsClicked) {
                    const typePosition = container.getAttribute('type-position');
                    viewer.style.opacity = 1;
                    viewer.style.visibility = 'visible';
                    loader.style.opacity = 1;
                    loader.style.visibility = 'visible';
                    if (answerGPT[typePosition] === ''){
                        const gptAnswer = await getGPTAnswer(GPTPROMPT(clientCardsNames[types[typePosition]], typePosition));
                        answerGPT[typePosition] = gptAnswer;
                        loader.style.opacity = 0;
                        loader.style.visibility = 'hidden';
                        typeText(document.querySelector('.text-content-of-viewer'), gptAnswer);
                    }
                    else{
                        loader.style.opacity = 0;
                        loader.style.visibility = 'hidden';
                        typeText(document.querySelector('.text-content-of-viewer'), answerGPT[typePosition]);
                    }
                    oneOfCardsClicked = true;

                    const _actualUserData = (await getData(getQueryParams().userId)).value;

                    if (_actualUserData.state === "MonthlyForecastPartnerMonthRespond"){ 
                        setTimeout(async () => {
                            await SendBotMessage(
                                getQueryParams().userId, 
                                "Для получения более глубокой диагностики финансовой ситуации и шагов по ее улучшению нажмите на кнопку «Полный Анализ финансов»\n\n*или выберите другую кнопку для получения информации.",
                                "EndFinanceCodeRoot",
                                endRootButtons(lang)
                            )
                        }, 5000)
                    }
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
}

if (getQueryParams().userId && getQueryParams().lang && getQueryParams().client_cards) {
    main();
}
