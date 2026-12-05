const script = {
    ru: `Посмотрите на свои карты и анализ внимательно🧜🏻‍♀️✨\n
Устраивает ли Вас ответ?\n
Если  «ДА»
Жмите на кнопку УСИЛИТЬ ПРЕДСКАЗАНИЕ\n
Если «НЕТ» 
Жмите на кнопку ИЗМЕНЕНИЕ ПРЕДСКАЗАНИЯ\n
Или просто задайте следующий вопрос, нажав на кнопку ЗАДАТЬ СЛЕДУЮЩИЙ ВОПРОС.`,

    en: `Look at your cards and analyze carefully 🧜🏻‍♀️✨\n
Are you satisfied with the answer?\n
If "YES"
Click the STRENGTHEN THE PREDICTION button\n
If "NO"
Click the CHANGE THE PREDICTION button\n
Or simply ask the next question by clicking the ASK THE NEXT QUESTION button.`,

    uk: `Подивіться на свої карти і уважно проаналізуйте 🧜🏻‍♀️✨\n
Чи задовольняє вас відповідь?\n
Якщо «ТАК»
Натискайте на кнопку ПОСИЛИТИ ПЕРЕДБАЧЕННЯ\n
Якщо «НІ»
Натискайте на кнопку ЗМІНИТИ ПЕРЕДБАЧЕННЯ\n
Або просто задайте наступне питання, натиснувши на кнопку ЗАДАТИ НАСТУПНЕ ПИТАННЯ.`,

    de: `Schauen Sie sich Ihre Karten an und analysieren Sie sorgfältig 🧜🏻‍♀️✨\n
Sind Sie mit der Antwort zufrieden?\n
Wenn „JA“
Klicken Sie auf die Schaltfläche VORHERSAGE VERSTÄRKEN\n
Wenn „NEIN“
Klicken Sie auf die Schaltfläche PROGNOSE ÄNDERN\n
Oder stellen Sie einfach die nächste Frage, indem Sie auf die Schaltfläche DIE NÄCHSTE FRAGE STELLEN klicken.`,

    sp: `Mira tus cartas y analiza cuidadosamente 🧜🏻‍♀️✨\n
¿Estás satisfecho con la respuesta?\n
Si "SÍ"
Haz clic en el botón FORTALECER LA PREDICCIÓN\n
Si "NO"
Haz clic en el botón CAMBIAR LA PREDICCIÓN\n
O simplemente haz la siguiente pregunta haciendo clic en el botón HACER LA SIGUIENTE PREGUNTA.`
}

function keyboardContinue(lang){
    switch (lang){
        case "ru": return [
            [
                {
                    "text": "УСИЛИТЬ ПРЕДСКАЗАНИЕ", "data": "up"
                }
            ],
            [
                {
                    "text": "ИЗМЕНЕНИЕ ПРЕДСКАЗАНИЯ", "data": "change"
                }
            ],
            [
                {
                    "text": "ЗАДАТЬ СЛЕДУЮЩИЙ ВОПРОС", "data": "next"
                }
            ]
        ]

        case "en": return [
            [
                {
                    "text": "STRENGTHEN THE PREDICTION", "data": "up"
                }
            ],
            [
                {
                    "text": "CHANGE PREDICTION", "data": "change"
                }
            ],
            [
                {
                    "text": "ASK NEXT QUESTION", "data": "next"
                }
            ]
        ]

        case "uk": return [
            [
                {
                    "text": "ПОСИЛИТИ ПЕРЕДБАЧЕННЯ", "data": "up"
                }
            ],
            [
                {
                    "text": "ЗМІНИТИ ПЕРЕДБАЧЕННЯ", "data": "change"
                }
            ],
            [
                {
                    "text": "ЗАДАТИ НАСТУПНЕ ПИТАННЯ", "data": "next"
                }
            ]
        ]

        case "de": return [
            [
                {
                    "text": "VORHERSAGE VERSTÄRKEN", "data": "up"
                }
            ],
            [
                {
                    "text": "PROGNOSE ÄNDERN", "data": "change"
                }
            ],
            [
                {
                    "text": "DIE NÄCHSTE FRAGE STELLEN", "data": "next"
                }
            ]
        ]

        case "sp": return [
            [
                {
                    "text": "FORTALECER LA PREDICCIÓN", "data": "up"
                }
            ],
            [
                {
                    "text": "CAMBIAR LA PREDICCIÓN", "data": "change"
                }
            ],
            [
                {
                    "text": "HACER LA SIGUIENTE PREGUNTA", "data": "next"
                }
            ]
        ]

        default: return [
            [
                {
                    "text": "УСИЛИТЬ ПРЕДСКАЗАНИЕ", "data": "up"
                }
            ],
            [
                {
                    "text": "ИЗМЕНЕНИЕ ПРЕДСКАЗАНИЯ", "data": "change"
                }
            ],
            [
                {
                    "text": "ЗАДАТЬ СЛЕДУЮЩИЙ ВОПРОС", "data": "next"
                }
            ]
        ]
    }
}