const privilageText = [
    {
        ru: "Основные черты",
        en: "Main characteristics",
        de: "Hauptmerkmale",
        sp: "Características principales",
        uk: "Основні риси"
    },
    {
        ru: "Любовь ❤️",
        en: "Love ❤️",
        de: "Liebe ❤️",
        sp: "Amor ❤️",
        uk: "Любов ❤️"
    },
    {
        ru: "Деньги 💰",
        en: "Money 💰",
        de: "Geld 💰",
        sp: "Dinero 💰",
        uk: "Гроші 💰"
    },
    {
        ru: "Здоровье 🍏",
        en: "Health 🍏",
        de: "Gesundheit 🍏",
        sp: "Salud 🍏",
        uk: "Здоров'я 🍏"
    },
    {
        ru: "Медитации ✨",
        en: "Meditations ✨",
        de: "Meditationen ✨",
        sp: "Meditaciones ✨",
        uk: "Медитації ✨"
    }
];

function endRootButtons(lang){
    switch (lang) {
        case "ru": return [
            [
                {text: "Полный Анализ финансов", data: "full"}
            ],
            [
                {text: "Расчитать совместимость Партнера", data: "partner"}
            ],
            [
                {text: "Личный прогноз на месяц", data: "monthly_forecast"}
            ],
            [
                {text: "Личный прогноз на год", data: "yearly_forecast"}
            ]
        ];

        case "en": return [
            [
                {text: "Full Financial Analysis", data: "full"}
            ],
            [
                {text: "Calculate Partner Compatibility", data: "partner"}
            ],
            [
                {text: "Personal forecast for the month", data: "monthly_forecast"}
            ],
            [
                {text: "Personal forecast for the year", data: "yearly_forecast"}
            ]
        ];

        case "de": return [
            [
                {text: "Vollständige Finanzanalyse", data: "full"}
            ],
            [
                {text: "Partnerkompatibilität berechnen", data: "partner"}
            ],
            [
                {text: "Persönliche Prognose für den Monat", data: "monthly_forecast"}
            ],
            [
                {text: "Persönliche Prognose für das Jahr", data: "yearly_forecast"}
            ]
        ];

        case "sp": return [
            [
                {text: "Análisis Financiero Completo", data: "full"}
            ],
            [
                {text: "Calcular Compatibilidad de Pareja", data: "partner"}
            ],
            [
                {text: "Pronóstico personal para el mes", data: "monthly_forecast"}
            ],
            [
                {text: "Pronóstico personal para el año", data: "yearly_forecast"}
            ]
        ];

        case "uk": return [
            [
                {text: "Повний Аналіз фінансів", data: "full"}
            ],
            [
                {text: "Розрахувати сумісність Партнера", data: "partner"}
            ],
            [
                {text: "Особистий прогноз на місяць", data: "monthly_forecast"}
            ],
            [
                {text: "Особистий прогноз на рік", data: "yearly_forecast"}
            ]
        ];

        default: return [
            [
                {text: "Полный Анализ финансов", data: "full"}
            ],
            [
                {text: "Расчитать совместимость Партнера", data: "partner"}
            ],
            [
                {text: "Личный прогноз на месяц", data: "monthly_forecast"}
            ],
            [
                {text: "Личный прогноз на год", data: "yearly_forecast"}
            ]
        ];
    }
}

const sendMessageText = {
    ru: "Для получения более глубокой диагностики финансовой ситуации и шагов по ее улучшению нажмите на кнопку «Полный Анализ финансов»\n\n*или выберите другую кнопку для получения информации.",
    en: `To get a deeper diagnosis of the financial situation and steps to improve it, press the "Full Financial Analysis" button\n\n*or choose another button for more information.`,
    de: "Um eine tiefere Diagnose der finanziellen Situation und Schritte zu deren Verbesserung zu erhalten, drücken Sie die Schaltfläche „Vollständige Finanzanalyse“\n\n*oder wählen Sie eine andere Schaltfläche, um weitere Informationen zu erhalten.",
    sp: `Para obtener un diagnóstico más profundo de la situación financiera y los pasos para mejorarla, presione el botón "Análisis Financiero Completo"\n\n*o elija otro botón para obtener más información. `,
    uk: "Для отримання більш глибокої діагностики фінансової ситуації та кроків для її покращення натисніть кнопку «Повний Аналіз фінансів»\n\n*або виберіть іншу кнопку для отримання інформації."
}