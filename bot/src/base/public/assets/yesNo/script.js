async function main() {
    const cardsToPrint = getQueryParams().cards.split('_'),
        lang = getQueryParams().lang,
        actualUserData = (await getData(getQueryParams().userId)).value,
        cardsNames = cardsToPrint.map(card => cards[card.toString()].name[lang]),
    
        cardsContainer = document.querySelector('.cards'),
        flipContainer = document.querySelectorAll('.flip-container'),
        containerOne = document.querySelector('.first'),
        containerTwo = document.querySelector('.second'),
        titleF = document.querySelector('.first > .title'),
        titleS = document.querySelector('.second > .title'),
        mainContainer = document.querySelector('.container'),

        inputSpace = document.querySelector('.input-space'),
        whileWatchingCard = document.querySelector('.what-you-feel-while-watching-card'),
        crystals = document.querySelector('.crystals'),
        buttonNext = document.querySelector('.next-or-submit-button'),
        textArea = inputSpace.querySelector('textarea'),

        mobileInputSpace = document.querySelector('.mobile-overlay-input-space'),
        mobileTextArea = mobileInputSpace.querySelector('textarea'),
        mobileButtonNext = document.querySelector('._next-or-submit-button'),
    
        imageF = containerOne.querySelector('.back img'),
        imageS = containerTwo.querySelector('.back img'),
    
        gpt  = document.querySelector('.gpt'),
        gptContent = document.querySelector('.content'),
        _quatters = document.querySelector('.quatters-in-gpt'),
        loader = document.querySelector('.loader-container'),
        quatters = document.querySelector('.quatters');
    
    let alreadyClicked = false, cardLoaded = false, clickedNextButtonCount = 0, clickingAvailable = true, dataCollect = [], mobileNextButtonAvailableToClick = false;
    
    document.querySelector('.click-a-card').innerHTML = titles[lang];
    
    titleF.innerHTML = cards[cardsToPrint[0].toString()].name[lang];
    titleS.innerHTML = cards[cardsToPrint[1].toString()].name[lang];
    
    imageF.src = cards[cardsToPrint[0]].photo;
    imageS.src = cards[cardsToPrint[1]].photo;

    textArea.placeholder = placeholder[lang];
    mobileTextArea.placeholder = placeholder[lang];
    whileWatchingCard.innerHTML = whatYouFeelWhileWatchingCard[lang][0];

    cardsContainer.addEventListener('click', () => {
        if (!alreadyClicked) {
            alreadyClicked = true;
            containerOne.style.transform = 'translate(12px, 0px) rotate(0deg) scale(0.65)';
            containerTwo.style.transform = 'translate(-12px, 0px) rotate(0deg) scale(0.65)';
    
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
                document.querySelector('.click-a-card').style.opacity = 0;
                cardsContainer.style.transform = 'translate(0px, -150px)';
                cardLoaded = true;
            }, 1600)

            setTimeout(() => {
                const sizes = cardsContainer.getBoundingClientRect();
                imageF.style.transform = analogTransit.left;
                containerOne.style.zIndex = 999;
                containerTwo.style.opacity = 0;
                containerOne.style.color = 'transparent';
                imageF.style.zIndex = 999;
                inputSpace.style.transform = 'translate(0px, 0px)';
                inputSpace.style.top = sizes.bottom + 80 + 'px';
                whileWatchingCard.style.transform = 'translate(0px, 0px)';
                whileWatchingCard.style.top = sizes.top - 40 + 'px';
            }, 2800);
        }
    })
    
    gpt.addEventListener('scroll', () => {
        if (gpt.scrollTop > 20) {
            _quatters.style.opacity = 0;
        }
        else _quatters.style.opacity = 1;
    })

    buttonNext.addEventListener('click', () => {
        if (clickingAvailable){
            if (clickedNextButtonCount === 0){
                dataCollect.push(textArea.value);
                clickingAvailable = false;
                imageF.style.transform = '';
                containerOne.style.zIndex = 1;
                containerTwo.style.opacity = 1;
                containerOne.style.color = 'white';
                imageF.style.zIndex = 0;
                inputSpace.style.transform = 'translate(0px, 400px)';
                inputSpace.style.top = 'auto';
                whileWatchingCard.style.transform = 'translate(0px, -400px)';
                textArea.value = '';
                clickedNextButtonCount++;

                setTimeout(() => {
                    const sizes = cardsContainer.getBoundingClientRect();
                    whileWatchingCard.innerText = whatYouFeelWhileWatchingCard[lang][1];
                    imageS.style.transform = analogTransit.right;
                    containerTwo.style.zIndex = 999;
                    containerOne.style.opacity = 0;
                    containerTwo.style.color = 'transparent';
                    imageS.style.zIndex = 999;
                    clickingAvailable = true;
                    inputSpace.style.transform = 'translate(0px, 0px)';
                    inputSpace.style.top = sizes.bottom + 80 + 'px';
                    whileWatchingCard.style.transform = 'translate(0px, 0px)';
                    whileWatchingCard.style.top = sizes.top - 40 + 'px';
                }, 1000);
            }
            else if (clickedNextButtonCount === 1){
                dataCollect.push(textArea.value);
                clickingAvailable = false;
                imageS.style.transform = '';
                containerTwo.style.zIndex = 1;
                containerOne.style.opacity = 1;
                containerTwo.style.color = 'white';
                imageS.style.zIndex = 0;
                inputSpace.style.transform = 'translate(0px, 400px)';
                inputSpace.style.top = 'auto';
                whileWatchingCard.style.transform = 'translate(0px, -400px)';
                crystals.style.opacity = 1;
                crystals.style.transform = 'translate(0px, 0px)';
                quatters.style.transform = 'translate(0px, 210px)';
                clickedNextButtonCount++;

                setTimeout(() => {
                    gpt.style.transform = 'translate(0px, -50px)';
                }, 600)

                setTimeout( async () => {
                    loader.style.opacity = 1;
                    _quatters.style.opacity = 1;
                    typeText(gptContent, await getGPTAnswer(promptGPT(lang, actualUserData.user_prompt, cardsNames, dataCollect)) +end[lang](false, isApple()));
                    loader.style.opacity = 0;
                }, 1800);

                if (actualUserData.state === "RespondPromptAndGoToYesNo"){
                    setTimeout(async () => {
                        await SendBotMessage(
                            getQueryParams().userId, 
                            script[lang],
                            "FinalRootChoose",
                            keyboardContinue(lang)
                        )
                    }, 3000);
                }
            }
        }
    })

    textArea.addEventListener('click', () => {
        if (isMob() && clickingAvailable){
            textArea.blur();
            mobileInputSpace.style.visibility = 'visible';
            mobileInputSpace.style.opacity = 1;
            mobileTextArea.focus();
            mobileNextButtonAvailableToClick = true;
            mainContainer.style.filter = 'blur(10px)';
        }
    })

    mobileButtonNext.addEventListener('click', () => {
        if (mobileNextButtonAvailableToClick && clickingAvailable){
            if (clickedNextButtonCount === 0){
                dataCollect.push(mobileTextArea.value);
                mobileTextArea.blur();
                mobileTextArea.value = '';

                setTimeout(() => {
                    clickingAvailable = false;
                    mobileInputSpace.style.visibility = 'hidden';
                    mobileInputSpace.style.opacity = 0;
                    imageF.style.transform = '';
                    containerOne.style.zIndex = 1;
                    containerTwo.style.opacity = 1;
                    containerOne.style.color = 'white';
                    imageF.style.zIndex = 0;
                    inputSpace.style.transform = 'translate(0px, 400px)';
                    inputSpace.style.top = 'auto';
                    whileWatchingCard.style.transform = 'translate(0px, -400px)';
                    textArea.value = '';
                    mainContainer.style.filter = 'none';
                    clickedNextButtonCount++;    
                }, 300);

                setTimeout(() => {
                    const sizes = cardsContainer.getBoundingClientRect();
                    whileWatchingCard.innerText = whatYouFeelWhileWatchingCard[lang][1];
                    imageS.style.transform = analogTransit.right;
                    containerTwo.style.zIndex = 999;
                    containerOne.style.opacity = 0;
                    containerTwo.style.color = 'transparent';
                    imageS.style.zIndex = 999;
                    clickingAvailable = true;
                    inputSpace.style.transform = 'translate(0px, 0px)';
                    inputSpace.style.top = sizes.bottom + 80 + 'px';
                    whileWatchingCard.style.transform = 'translate(0px, 0px)';
                    whileWatchingCard.style.top = sizes.top - 25 + 'px';
                }, 1000);
            }
            else if (clickedNextButtonCount === 1){
                dataCollect.push(mobileTextArea.value);
                mobileTextArea.blur();
                mobileTextArea.value = '';

                setTimeout(() => {
                    clickingAvailable = false;
                    mobileInputSpace.style.visibility = 'hidden';
                    mobileInputSpace.style.opacity = 0;
                    mainContainer.style.filter = 'none';
                    imageS.style.transform = '';
                    containerTwo.style.zIndex = 1;
                    containerOne.style.opacity = 1;
                    containerTwo.style.color = 'white';
                    imageS.style.zIndex = 0;
                    inputSpace.style.transform = 'translate(0px, 400px)';
                    inputSpace.style.top = 'auto';
                    whileWatchingCard.style.transform = 'translate(0px, -400px)';
                    cardsContainer.style.transform = 'translateY(-30vh)';
                    clickedNextButtonCount++;
                }, 300);

                setTimeout(() => {
                    const sizes = cardsContainer.getBoundingClientRect();
                    gpt.style.transform = 'translate(0px, 0px)';
                    gpt.style.top = sizes.bottom - 40 + 'px';
                }, 600)

                setTimeout( async () => {
                    loader.style.opacity = 1;
                    _quatters.style.opacity = 1;
                    typeText(gptContent, await getGPTAnswer(promptGPT(lang, actualUserData.user_prompt, cardsNames, dataCollect)) +end[lang](false, isApple()));
                    loader.style.opacity = 0;
                }, 1800);

                if (actualUserData.state === "RespondPromptAndGoToYesNo"){
                    setTimeout(async () => {
                        await SendBotMessage(
                            getQueryParams().userId, 
                            script[lang],
                            "FinalRootChoose",
                            keyboardContinue(lang)
                        )
                    }, 3000);
                }
            }
        }
    })

    textArea.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            textArea.blur();

            if (clickingAvailable){
                if (clickedNextButtonCount === 0){
                    dataCollect.push(textArea.value);
                    clickingAvailable = false;
                    imageF.style.transform = '';
                    containerOne.style.zIndex = 1;
                    containerTwo.style.opacity = 1;
                    containerOne.style.color = 'white';
                    imageF.style.zIndex = 0;
                    inputSpace.style.transform = 'translate(0px, 400px)';
                    inputSpace.style.top = 'auto';
                    whileWatchingCard.style.transform = 'translate(0px, -400px)';
                    crystals.style.opacity = 1;
                    crystals.style.transform = 'translate(0px, 0px)';
                    textArea.value = '';
                    clickedNextButtonCount++;

                    setTimeout(() => {
                        const sizes = cardsContainer.getBoundingClientRect();
                        whileWatchingCard.innerText = whatYouFeelWhileWatchingCard[lang][1];
                        imageS.style.transform = analogTransit.right;
                        containerTwo.style.zIndex = 999;
                        containerOne.style.opacity = 0;
                        containerTwo.style.color = 'transparent';
                        imageS.style.zIndex = 999;
                        clickingAvailable = true;
                        inputSpace.style.transform = 'translate(0px, 0px)';
                        inputSpace.style.top = sizes.bottom + 80 + 'px';
                        whileWatchingCard.style.transform = 'translate(0px, 0px)';
                        whileWatchingCard.style.top = sizes.top - 40 + 'px';
                    }, 1000);
                }
                else if (clickedNextButtonCount === 1){
                    dataCollect.push(textArea.value);
                    clickingAvailable = false;
                    imageS.style.transform = '';
                    containerTwo.style.zIndex = 1;
                    containerOne.style.opacity = 1;
                    containerTwo.style.color = 'white';
                    imageS.style.zIndex = 0;
                    inputSpace.style.transform = 'translate(0px, 400px)';
                    inputSpace.style.top = 'auto';
                    whileWatchingCard.style.transform = 'translate(0px, -400px)';
                    crystals.style.opacity = 1;
                    crystals.style.transform = 'translate(0px, 0px)';
                    quatters.style.transform = 'translate(0px, 210px)';
                    clickedNextButtonCount++;

                    setTimeout(() => {
                        const sizes = cardsContainer.getBoundingClientRect();
                        gpt.style.transform = 'translate(0px, 0px)';
                        gpt.style.top = sizes.bottom - 40 + 'px';
                    }, 600)

                    setTimeout( async () => {
                        _quatters.style.opacity = 1;
                        loader.style.opacity = 1;
                        typeText(gptContent, await getGPTAnswer(promptGPT(lang, actualUserData.user_prompt, cardsNames, dataCollect)) + end[lang](false, isApple()));
                        loader.style.opacity = 0;
                    }, 1800);

                    if (actualUserData.state === "RespondPromptAndGoToYesNo"){
                        setTimeout(async () => {
                            await SendBotMessage(
                                getQueryParams().userId, 
                                script[lang],
                                "FinalRootChoose",
                                keyboardContinue(lang)
                            )
                        }, 3000);
                    }
                }
            }
        }
    });

    mobileInputSpace.addEventListener('click', (event) => {
        if (!mobileTextArea.contains(event.target) && !mobileButtonNext.contains(event.target)){
            mobileInputSpace.style.opacity = 0;
            mobileInputSpace.style.visibility = 'hidden';
            mobileTextArea.blur();
            mainContainer.style.filter = 'none';
        }
    })    
}

if (getQueryParams().userId && getQueryParams().lang && getQueryParams().cards) {
    main();
}
