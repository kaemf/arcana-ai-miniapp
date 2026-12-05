async function main() {
    const cardToPrint = getQueryParams().card,
        lang = getQueryParams().lang,
        stage = parseInt(getQueryParams().stage),
        idForm = getQueryParams().idForm,
        actualUserData = (await getData(getQueryParams().userId)).value,
        cardName = cards[cardToPrint.toString()].name[lang],
    
        flipContainer = document.querySelector('.flip-container'),
        containerTwo = document.querySelector('.second'),
        titleS = document.querySelector('.second > .title'),
        cardsContainer = document.querySelector('.cards'),
    
        imageS = containerTwo.querySelector('.back img'),
    
        gpt = document.querySelector('.gpt'),
        gptBackground = document.querySelector('.gpt-background'),
        gptContent = document.querySelector('.content'),
        _quatters = document.querySelector('.quatters-in-gpt'),
        loader = document.querySelector('.loader-container');
    
    let cardLoaded = false, oneOfCardsClicked = false;
    
    titleS.innerHTML = cards[cardToPrint.toString()].name[lang];
    imageS.src = cards[cardToPrint.toString()].photo;

    setTimeout(() => {
        containerTwo.style.opacity = 1;
        containerTwo.style.transform = 'translate(0px, 0px) scale(1)';

        setTimeout(() => {
            flipContainer.classList.toggle('flip');
            flipContainer.closest('.card-container').style.color = 'white';
            flipContainer.classList.toggle('anim-card-clickable');
        }, 1300)

        setTimeout(() => {
            cardsContainer.style.transform = 'translate(0px, -110px) scale(1)';
            if (isMob()) {
                cardsContainer.style.transform = 'translate(0px, -140px) scale(1)';
                gpt.style.height = '30%';
            }
        }, 1600);

        setTimeout(() => {
            const sizes = cardsContainer.getBoundingClientRect(),
                gptSizes = gpt.getBoundingClientRect();
            gpt.style.transform = 'translate(0px, 0px)';
            gpt.style.top = sizes.bottom + 'px';
            gptBackground.style.height = `${gptSizes.height}px`;
            gptBackground.style.width = `${gptSizes.width}px`;
            gptBackground.style.top = `${sizes.bottom}px`;
            gptBackground.style.left = `${gptSizes.left}px`;
        }, 1800);

        setTimeout(async () => {
            cardLoaded = true;
            gptBackground.style.opacity = 1;
            _quatters.style.opacity = 1;
            loader.style.opacity = 1;
            const gptAnswer = await getGPTAnswerById(idForm);
            if (gptAnswer){
                typeText(gptContent, gptAnswer.gpt + end[lang](true, isApple()));
            }
            else{
                if (stage === 1){
                    const _gptAnswer = await getGPTAnswer(GPTPrompts[lang][stage](actualUserData.modelingPromptFirst, cardName));
                    await writeNewGPTAnswer(idForm, _gptAnswer);
                    typeText(gptContent, _gptAnswer + end[lang](true, isApple()))
                }
                else if (stage === 2){
                    const _gptAnswer = await getGPTAnswer(GPTPrompts[lang][stage](actualUserData.modelingPromptFirst, actualUserData.modelingPromptActual, cardName));
                    await writeNewGPTAnswer(idForm, _gptAnswer);
                    typeText(gptContent, _gptAnswer + end[lang](true, isApple()))
                }
                else{
                    const _gptAnswer = await getGPTAnswer(GPTPrompts[lang][2](actualUserData.modelingPromptFirst, actualUserData.modelingPromptActual, cardName));
                    await writeNewGPTAnswer(idForm, _gptAnswer);
                    typeText(gptContent, _gptAnswer + end[lang](true, isApple()))
                }
            }
            loader.style.opacity = 0;
        }, 2100);


        if ((stage === 1 || stage === 2) && (actualUserData.state === "ModelingSoloRespondPrompt" || actualUserData.state === "ModelingHelpRespondPrompt" || actualUserData.state === "ModelingRespondToPrompt")) {
            setTimeout(async () => {
                await SendBotMessage(
                    getQueryParams().userId,
                    afterCard[lang][stage],
                    getQueryParams().nextState,
                    _keyboardContinue(lang, stage)
                )
            }, 3000);
        }
    }, 1000);
    
    gpt.addEventListener('scroll', () => {
        if (gpt.scrollTop > 20) {
            _quatters.style.opacity = 0;
        }
        else _quatters.style.opacity = 1;
    })

    flipContainer.addEventListener('click', () => {
        if (cardLoaded){
            if (!oneOfCardsClicked) {
                oneOfCardsClicked = true;
                flipContainer.style.transform = "translate(0px, 140px) rotate(0deg) scale(1.8)";
                flipContainer.parentElement.style.zIndex = 999
                gpt.style.zIndex = -1;
                gpt.style.opacity = 0;
                gptBackground.style.zIndex = -1;
            }
            else {
                oneOfCardsClicked = false;
                flipContainer.style.transform = '';
                flipContainer.parentElement.style.zIndex = 1
                gptBackground.style.zIndex = 1;
                gpt.style.zIndex = 1;
                gpt.style.opacity = 1;
            }
        }
    })
}

if (getQueryParams().userId && getQueryParams().lang && getQueryParams().card) {
    main();
}
