async function main() {
    const cardsToPrint = getQueryParams().cards.split('_'),
        lang = getQueryParams().lang,
        idForm = getQueryParams().idForm,
        actualUserData = (await getData(getQueryParams().userId)).value,
        cardsNames = cardsToPrint.map(card => cards[card.toString()].name[lang]),
    
        flipContainer = document.querySelectorAll('.flip-container'),
        cardsContainer = document.querySelector('.cards'), 
        containerOne = document.querySelector('.first'),
        containerTwo = document.querySelector('.second'), 
        containerThree = document.querySelector('.third'), 
        titleF = document.querySelector('.first > .title'),
        titleS = document.querySelector('.second > .title'),
        titleT = document.querySelector('.third > .title'),
    
        imageF = containerOne.querySelector('.back img'),
        imageS = containerTwo.querySelector('.back img'),
        imageT = containerThree.querySelector('.back img'),
    
        gpt  = document.querySelector('.gpt'),
        gptContent = document.querySelector('.content'),
        _quatters = document.querySelector('.quatters-in-gpt'),
        loader = document.querySelector('.loader-container');
    
    let cardLoaded = false, oneOfCardsClicked = false;
    
    // document.querySelector('.click-a-card').innerHTML = titles[lang];
    
    titleF.innerHTML = cards[cardsToPrint[0].toString()].name[lang];
    titleS.innerHTML = cards[cardsToPrint[1].toString()].name[lang];
    titleT.innerHTML = cards[cardsToPrint[2].toString()].name[lang];
    
    imageF.src = cards[cardsToPrint[0]].photo;
    imageS.src = cards[cardsToPrint[1]].photo;
    imageT.src = cards[cardsToPrint[2]].photo;
    
    cardsContainer.style.transform = 'translate(0px, 0px)';

    setTimeout(() => {
        flipContainer.forEach((container, index) => {
            setTimeout(() => {
                container.classList.toggle('flip');
                container.closest('.card-container').style.color = 'white';
                container.querySelector('.back img').style.boxShadow = '0px 0px 52px 0px rgba(51, 51, 51, 0)';
                container.classList.toggle('anim-card-clickable');
            }, 300 * index);
        })
    }, 600)

    setTimeout(() => {
        cardsContainer.style.transform = 'translate(0px, -150px)';
        cardLoaded = true;
    }, 1600)

    setTimeout(() => {
        const sizes = cardsContainer.getBoundingClientRect();
        gpt.style.transform = `translate(0, 0)`;
        gpt.style.top = `${sizes.bottom + 30}px`;
    }, 2000)

    setTimeout(async () => {
        _quatters.style.opacity = 1;
        loader.style.opacity = 1;
        const gptAnswer = await getGPTAnswerById(idForm);
        if (gptAnswer) typeText(gptContent, gptAnswer.gpt + end[lang](false, isApple()));
        else{
            const _getGptAnswer = await getGPTAnswer(_GPT_Prompt_(cardsNames));
            await writeNewGPTAnswer(idForm, _getGptAnswer);
            typeText(gptContent, _getGptAnswer + end[lang](false, isApple()));
        }
        loader.style.opacity = 0;
    }, 2600)
    
    if (actualUserData.state === "MonthlyForecastBithdayRespond"){
        setTimeout(async () => {
            await SendBotMessage(
                getQueryParams().userId, 
                "Что дальше?",
                "EndRootForecast",
                endRootForecast(lang)
            )
        }, 4200);
    }
        
    
    gpt.addEventListener('scroll', () => {
        if (gpt.scrollTop > 20) {
            _quatters.style.opacity = 0;
        }
        else _quatters.style.opacity = 1;
    })
    
    flipContainer.forEach((container) => {
        container.addEventListener('click', () => {
            if (cardLoaded){
                if (!oneOfCardsClicked) {
                    oneOfCardsClicked = true;
                    container.style.transform = foreCastTransit[container.getAttribute('type-position')];
                    container.parentElement.style.zIndex = 999
                    gpt.style.zIndex = -1;
        
                    flipContainer.forEach((otherContainer) => {
                        if (container !== otherContainer) {
                            otherContainer.parentElement.style.opacity = 0;
                        }
                    })
                }
                else {
                    oneOfCardsClicked = false;
                    container.style.transform = '';
                    container.parentElement.style.zIndex = 1
                    gpt.style.zIndex = 1;
        
                    flipContainer.forEach((otherContainer) => {
                        if (container !== otherContainer) {
                            otherContainer.parentElement.style.opacity = 1;
                        }
                    })
                }
            }
        })
    })
}

if (getQueryParams().userId && getQueryParams().lang && getQueryParams().cards) {
    main();
}
