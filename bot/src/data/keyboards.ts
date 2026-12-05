import { Markup } from "telegraf";
import { config } from "../base/config";
import Link from "./link";
type HideableIKBtn = ReturnType<typeof Markup.button.callback>;

class Keyboard{
    categories(language_code: string){
        switch(language_code){
            case "ru": return [
                [
                    {
                        text: "🆕 Новичкам", data: ""
                    }
                ],
                [
                    {
                        text: "🔑 Расчет Личного Аркана и Финансового кода", data: ""
                    }
                ],
                [
                    {
                        text: "🔮 Предсказание", data: ""
                    },
                    {
                        text: "🖥️ Самопрограммирование", data: ""
                    }
                ],[
                    {
                        text: "🧘‍♀️ Медитации", data: ""
                    },
                    {
                        text: "🏋️‍♂️ Тренинги", data: ""
                    },
                ],[
                    {
                        text: "📖 Гайд, инструкции, примеры раскладов", data: ""
                    },
                ],[
                    {
                        text: "🎙️ Подкасты", data: ""
                    }
                ],
                [
                    {
                        text: "🤝 Партнерская программа", data: ""
                    },
                ],
                [
                    {
                        text: "✍️ Оставить отзыв", data: ""
                    },
                    {
                        text: "❤️ Служба заботы", data: ""
                    }
                ]
            ]

            case "en": return [
                [
                    {
                        text: "🆕 Beginners", data: ""
                    }
                ],
                [
                    {
                        text: "🔑 Calculation of Personal Arcana and Financial Code", data: ""
                    }
                ],
[
                    {
                        text: "🔮 Predictions", data: ""
                    },
                    {
                        text: "🖥️ Self-Programming", data: ""
                    }
                ],
                [
                    {
                        text: "🧘‍♀️ Meditations", data: ""
                    },
                    {
                        text: "🏋️‍♂️ Training", data: ""
                    }
                ],[
                    {
                        text: "📖 Guide, Instructions, Examples of layouts", data: ""
                    },
                ],[
                    {
                        text: "🎙️ Podcasts", data: ""
                    }
                ],
                [
                    {
                        text: "🤝 Affiliate Program", data: ""
                    }
                ],
                [
                    {
                        text: "✍️ Leave a Review", data: ""
                    },
                    {
                        text: "❤️ Customer Care", data: ""
                    }
                ]
            ]

            case "de": return [
                [
                    {
                        text: "🆕 Anfänger", data: ""
                    }
                ],
                [
                    {
                        text: "🔑 Berechnung der persönlichen Arkana und des finanziellen Codes", data: ""
                    }
                ],
                [
                    {
                        text: "🔮 Vorhersagen", data: ""
                    },
                    {
                        text: "🖥️ Selbstprogrammierung", data: ""
                    }
                ],[
                    {
                        text: "🧘‍♀️ Meditationen", data: ""
                    },
                    {
                        text: "🏋️‍♂️ Schulungen", data: ""
                    },
                ],[
                    {
                        text: "📖 Leitfaden, Anleitungen, Beispiele für Layouts", data: ""
                    },
                ],[
                    {
                        text: "🎙️ Podcasts", data: ""
                    }
                ],
                [
                    {
                        text: "🤝 Partnerprogramm", data: ""
                    },
                ],
                [
                    {
                        text: "✍️ Bewertung abgeben", data: ""
                    },
                    {
                        text: "❤️ Kundencare", data: ""
                    }
                ]
            ]

            case "sp": return [
                [
                    {
                        text: "🆕 Principiantes", data: ""
                    }
                ],
                [
                    {
                        text: "🔑 Cálculo del Arcano Personal y del Código Financiero", data: ""
                    }
                ],
                [
                    {
                        text: "🔮 Predicciones", data: ""
                    },
                    {
                        text: "🖥️ Autoprogramación", data: ""
                    }
                ],[
                    {
                        text: "🧘‍♀️ Meditaciones", data: ""
                    },
                    {
                        text: "🏋️‍♂️ Entrenamiento", data: ""
                    }
                ],[
                    {
                        text: "📖 Guía, Instrucciones, Ejemplos de diseños", data: ""
                    }
                ],[
                    {
                        text: "🎙️ Podcasts", data: ""
                    }
                ],
                [
                    {
                        text: "🤝 Programa de Afiliación", data: ""
                    }
                ],
                [
                    {
                        text: "✍️ Dejar una Opinión", data: ""
                    },
                    {
                        text: "❤️ Atención al Cliente", data: ""
                    }
                ]
            ]

            case "uk": return [
                [
                    {
                        text: "🆕 Новачкам", data: ""
                    }
                ],
                [
                    {
                        text: "🔑 Розрахунок Особистого Аркана та Фінансового коду", data: ""
                    }
                ],
                [
                    {
                        text: "🔮 Прогнози", data: ""
                    },
                    {
                        text: "🖥️ Самопрограмування", data: ""
                    }
                ],[
                    {
                        text: "🧘‍♀️ Медитації", data: ""
                    },
                    {
                        text: "🏋️‍♂️ Тренування", data: ""
                    }
                ],[
                    {
                        text: "📖 Гід, Інструкції, Приклади розкладів", data: ""
                    },
                ],[
                    {
                        text: "🎙️ Подкасти", data: ""
                    }
                ],
                [
                    {
                        text: "🤝 Програма партнерства", data: ""
                    }
                ],
                [
                    {
                        text: "✍️ Залишити відгук", data: ""
                    },
                    {
                        text: "❤️ Служба турботи", data: ""
                    }
                ]
            ]

            default: return [
                [
                    {
                        text: "🆕 Новичкам", data: ""
                    }
                ],
                [
                    {
                        text: "🔑 Расчет Личного Аркана и Финансового кода", data: ""
                    }
                ],
                [
                    {
                        text: "🔮 Предсказание", data: ""
                    },
                    {
                        text: "🖥️ Самопрограммирование", data: ""
                    }
                ],[
                    {
                        text: "🧘‍♀️ Медитации", data: ""
                    },
                    {
                        text: "🏋️‍♂️ Тренинги", data: ""
                    },
                ],
                [
                    {
                        text: "📖 Гайд, инструкции, примеры раскладов", data: ""
                    },
                ],[
                    {
                        text: "🎙️ Подкасты", data: ""
                    }
                ],
                [
                    {
                        text: "🤝 Партнерская программа", data: ""
                    },
                ],
                [
                    {
                        text: "✍️ Оставить отзыв", data: ""
                    },
                    {
                        text: "❤️ Служба заботы", data: ""
                    }
                ]
            ]
        }
    }

    underFunctionTrivia(language_code: string){
        switch(language_code){
            case 'ru': return [
                [
                    {
                        text: "Общие вопросы", data: "cards"
                    }
                ],
                [
                    {
                        text: "Выбор", data: "yesNo"
                    }
                ]
            ]

            case "en": return [
                [
                    {
                        text: "General Questions", data: "cards"
                    }
                ],
                [
                    {
                        text: "Choice", data: "yesNo"
                    }
                ]
            ]

            case "de": return [
                [
                    {
                        text: "Allgemeine Fragen", data: "cards"
                    }
                ],
                [
                    {
                        text: "Wahl", data: "yesNo"
                    }
                ]
            ]

            case "sp": return [
                [
                    {
                        text: "Preguntas Generales", data: "cards"
                    }
                ],
                [
                    {
                        text: "Elección", data: "yesNo"
                    }
                ]
            ]

            case "uk": return [
                [
                    {
                        text: "Загальні питання", data: "cards"
                    }
                ],
                [
                    {
                        text: "Вибір", data: "yesNo"
                    }
                ]
            ]

            default: return [
                [
                    {
                        text: "Общие вопросы", data: "cards"
                    }
                ],
                [
                    {
                        text: "Выбор", data: "yesNo"
                    }
                ]
            ]
        }
    }

    askCards(language_code: string){
        switch(language_code){
            case 'ru': return [
                [
                    {
                        text: "ЗАДАТЬ КАРТАМ ВОПРОС"
                    }
                ]
            ]

            case 'en': return [
                [
                    {
                        text: "ASK THE CARDS A QUESTION"
                    }
                ]
            ]

            case 'de': return [
                [
                    {
                        text: "EINE FRAGE AN DIE KARTEN STELLEN"
                    }
                ]
            ]

            case 'sp': return [
                [
                    {
                        text: "HACER UNA PREGUNTA A LAS CARTAS"
                    }
                ]
            ]

            case 'uk': return [
                [
                    {
                        text: "ЗАДАТИ КАРТАМ ПИТАННЯ"
                    }
                ]
            ]

            default: return [
                [
                    {
                        text: "ЗАДАТЬ КАРТАМ ВОПРОС"
                    }
                ]
            ]
        }
    }

    inlineInstruction(language_code: string): any{
        switch(language_code){
            case 'ru': return [
                [
                    {
                        text: "ИНСТРУКЦИЯ",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            case 'en': return [
                [
                    {
                        text: "INSTRUCTION",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            case 'de': return [
                [
                    {
                        text: "ANLEITUNG",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            case 'sp': return [
                [
                    {
                        text: "INSTRUCCIÓN",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            case 'uk': return [
                [
                    {
                        text: "ІНСТРУКЦІЯ",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            default: return [
                [
                    {
                        text: "ИНСТРУКЦИЯ",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]
        }
    }

    keyboardContinue(lang: string) {
        switch (lang){
            case "ru": return [
                [
                    {
                        text: "УСИЛИТЬ ПРЕДСКАЗАНИЕ", data: "up"
                    }
                ],
                [
                    {
                        text: "ИЗМЕНЕНИЕ ПРЕДСКАЗАНИЯ", data: "change"
                    }
                ],
                [
                    {
                        text: "ЗАДАТЬ СЛЕДУЮЩИЙ ВОПРОС", data: "next"
                    }
                ]
            ]
    
            case "en": return [
                [
                    {
                        text: "STRENGTHEN THE PREDICTION", data: "up"
                    }
                ],
                [
                    {
                        text: "CHANGE PREDICTION", data: "change"
                    }
                ],
                [
                    {
                        text: "ASK NEXT QUESTION", data: "next"
                    }
                ]
            ]
    
            case "uk": return [
                [
                    {
                        text: "ПОСИЛИТИ ПЕРЕДБАЧЕННЯ", data: "up"
                    }
                ],
                [
                    {
                        text: "ЗМІНИТИ ПЕРЕДБАЧЕННЯ", data: "change"
                    }
                ],
                [
                    {
                        text: "ЗАДАТИ НАСТУПНЕ ПИТАННЯ", data: "next"
                    }
                ]
            ]
    
            case "de": return [
                [
                    {
                        text: "VORHERSAGE VERSTÄRKEN", data: "up"
                    }
                ],
                [
                    {
                        text: "PROGNOSE ÄNDERN", data: "change"
                    }
                ],
                [
                    {
                        text: "DIE NÄCHSTE FRAGE STELLEN", data: "next"
                    }
                ]
            ]
    
            case "sp": return [
                [
                    {
                        text: "FORTALECER LA PREDICCIÓN", data: "up"
                    }
                ],
                [
                    {
                        text: "CAMBIAR LA PREDICCIÓN", data: "change"
                    }
                ],
                [
                    {
                        text: "HACER LA SIGUIENTE PREGUNTA", data: "next"
                    }
                ]
            ]

            default: return [
                [
                    {
                        text: "УСИЛИТЬ ПРЕДСКАЗАНИЕ", data: "up"
                    }
                ],
                [
                    {
                        text: "ИЗМЕНЕНИЕ ПРЕДСКАЗАНИЯ", data: "change"
                    }
                ],
                [
                    {
                        text: "ЗАДАТЬ СЛЕДУЮЩИЙ ВОПРОС", data: "next"
                    }
                ]
            ]
        }
    }

    endOfGadanieNoPremium(lang: string) {
        switch (lang){
            case "ru": return [
                [
                    {
                        text: "МУДРАЯ ГАВАНЬ. Узнать больше🐳", data: "details"
                    }
                ],
                [
                    {
                        text: "ТИХАЯ ЛАГУНА. Продолжу завтра 🐠", data: "later"
                    }
                ]
            ]

            case "en": return [
                [
                    {
                        text: "WISE HAVEN. Learn more 🐳", data: "details"
                    }
                ],
                [
                    {
                        text: "QUIET LAGOON. I’ll continue tomorrow 🐠", data: "later"
                    }
                ]
            ]

            case "de": return [
                [
                    {
                        text: "WISE HAVEN. Learn more 🐳", data: "details"
                    }
                ],
                [
                    {
                        text: "RUHIGE LAGUNE. Ich mache morgen weiter 🐠", data: "later"
                    }
                ]
            ]

            case "sp": return [
                [
                    {
                        text: "PUERTO SABIO. Saber más 🐳", data: "details"
                    }
                ],
                [
                    {
                        text: "LAGUNA TRANQUILA. Continuaré mañana 🐠", data: "later"
                    }
                ]
            ]

            case "uk": return [
                [
                    {
                        text: "МУДРАЯ ГАВАНЬ. Дізантися більше🐳", data: "details"
                    }
                ],
                [
                    {
                        text: "ТИХАЯ ЛАГУНА. Продовжити завтра 🐠", data: "later"
                    }
                ]
            ]

            default: return [
                [
                    {
                        text: "МУДРАЯ ГАВАНЬ. Узнать больше🐳", data: "details"
                    }
                ],
                [
                    {
                        text: "ТИХАЯ ЛАГУНА. Продолжу завтра 🐠", data: "later"
                    }
                ]
            ]
        }
    }

    priceKeyboards(lang: string): any {
        switch (lang){
            case 'ru': return [
                [
                    {
                        text: "ЦЕННИК -1",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦЕННИК -2",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦЕННИК -3",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦЕННИК -4",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦЕННИК -5",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            case 'en': return [
                [
                    {
                        text: "PREISSCHILD -1",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "PREISSCHILD -2",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "PREISSCHILD -3",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "PREISSCHILD -4",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "PREISSCHILD -5",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            case 'de': return [
                [
                    {
                        text: "PREISSCHILD -1",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "PREISSCHILD -2",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "PREISSCHILD -3",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "PREISSCHILD -4",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "PREISSCHILD -5",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            case 'sp': return [
                [
                    {
                        text: "ETIQUETA DE PRECIO -1",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ETIQUETA DE PRECIO -2",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ETIQUETA DE PRECIO -3",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ETIQUETA DE PRECIO -4",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ETIQUETA DE PRECIO -5",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            case 'uk': return [
                [
                    {
                        text: "ЦІННИК -1",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦІННИК -2",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦІННИК -3",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦІННИК -4",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦІННИК -5",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]

            default: return [
                [
                    {
                        text: "ЦЕННИК -1",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦЕННИК -2",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦЕННИК -3",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦЕННИК -4",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ],
                [
                    {
                        text: "ЦЕННИК -5",
                        web_app: {url: `${Link()}/gallery`}
                    }
                ]
            ]
        }
    }

    giveAMoney(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "ВЫВЕСТИ ДЕНЬГИ", data: "giveAMoney"}
                ]
            ]

            case "en": return [
                [
                    {text: "WITHDRAW MONEY", data: "giveAMoney"}
                ]
            ]

            case "de": return [
                [
                    {text: "GELD ABHEBEN", data: "giveAMoney"}
                ]
            ]

            case "sp": return [
                [
                    {text: "RETIRAR DINERO", data: "giveAMoney"}
                ]
            ]

            case "uk": return [
                [
                    {text: "ВИВЕСТИ ГРОШІ", data: "giveAMoney"}
                ]
            ]

            default: return [
                [
                    {text: "ВЫВЕСТИ ДЕНЬГИ", data: "giveAMoney"}
                ]
            ]
        }
    }

    financeCodeCalculate(language_code: string) {
        switch (language_code) {
            case "ru": return [
                [
                    {text: "Рассчитать Личный Финансовый код", data: ""}
                ]
            ]

            case "en": return [
                [
                    {text: "Calculate the Personal Financial Code", data: ""}
                ]
            ]

            case "de": return [
                [
                    {text: "Berechnen Sie den persönlichen Finanzcode", data: ""}
                ]
            ]

            case "sp": return [
                [
                    {text: "Calcular el Código Financiero Personal", data: ""}
                ]
            ]

            case "uk": return [
                [
                    {text: "Розрахувати Особистий Фінансовий Код", data: ""}
                ]
            ]

            default: return [
                [
                    {text: "Рассчитать Личный Финансовый код", data: ""}
                ]
            ]
        }
    }

    inlineWatchVideoFinanceCode(language_code: string, id: number): any {
        switch (language_code){
            case "ru": return [
                [
                    {text: "Смотреть видео", web_app: {url: config.financeIntroVideoUrl || `${Link()}/gallery`}},
                ],
                [
                    Markup.button.callback("Рассчитать Личный Финансовый код", `financeCodeContinue:${id}`),
                ]
            ]

            case "en": return [
                [
                    {text: "Watch the video", web_app: {url: config.financeIntroVideoUrl || `${Link()}/gallery`}},
                ],
                [
                    Markup.button.callback("Calculate the Personal Financial Code", `financeCodeContinue:${id}`),
                ]
            ]

            case "de": return [
                [
                    {text: "Video ansehen", web_app: {url: config.financeIntroVideoUrl || `${Link()}/gallery`}},
                ],
                [
                    Markup.button.callback("Berechnen Sie den persönlichen Finanzcode", `financeCodeContinue:${id}`),
                ]
            ]

            case "sp": return [
                [
                    {text: "Ver el video", web_app: {url: config.financeIntroVideoUrl || `${Link()}/gallery`}},
                ],
                [
                    Markup.button.callback("Calcular el Código Financiero Personal", `financeCodeContinue:${id}`),
                ]
            ]

            case "uk": return [
                [
                    {text: "Подивитися відео", web_app: {url: config.financeIntroVideoUrl || `${Link()}/gallery`}},
                ],
                [
                    Markup.button.callback("Розрахувати Особистий Фінансовий Код", `financeCodeContinue:${id}`),
                ]
            ]

            default: return [
                [
                    {text: "Смотреть видео", web_app: {url: config.financeIntroVideoUrl || `${Link()}/gallery`}},
                ],
                [
                    Markup.button.callback("Рассчитать Личный Финансовый код", `financeCodeContinue:${id}`),
                ]
            ]
        }
    }

    addArkaneCalculate(language_code: string) {
        switch (language_code) {
            case "ru": return [
                [
                    {text: "🔢 РАССЧИТАТЬ МОЙ АРКАН", data: ""}
                ]
            ]

            case "en": return [
                [
                    {text: "🔢 CALCULATE MY ARCANA", data: ""}
                ]
            ]

            case "de": return [
                [

                    {text: "🔢 BERECHNE MEINEN ARKANA", data: ""}
                ]
            ]

            case "sp": return [
                [
                    {text: "🔢 CALCULAR MI ARCANO", data: ""}
                ]
            ]

            case "uk": return [
                [
                    {text: "🔢 РОЗРАХУВАТИ МІЙ АРКАН", data: ""}
                ]
            ]

            default: return [
                [
                    {text: "🔢 РАССЧИТАТЬ МОЙ АРКАН", data: ""}
                ]
            ]
        }
    }

    addArkaneWantToCheck(language_code: string) {
        switch (language_code) {
            case "ru": return [
                [
                    {text: "Да, хочу узнать!", data: ""}
                ]
            ]

            case "en": return [
                [
                    {text: "Yes, I want to find out!", data: ""}
                ]
            ]

            case "de": return [
                [
                    {text: "Ja, ich will es herausfinden!", data: ""}
                ]
            ]

            case "sp": return [
                [
                    {text: "¡Sí, quiero saberlo!", data: ""}
                ]
            ]

            case "uk": return [
                [
                    {text: "Так, хочу дізнатися!", data: ""}
                ]
            ]

            default: return [
                [
                    {text: "Да, хочу узнать!", data: ""}
                ]
            ]
        }
    }

    addArkaneStartMeditation(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "🧘 Начать медитации", data: ""}
                ]
            ]

            case "en": return [
                [
                    {text: "🧘 Start meditations", data: ""}
                ]
            ]

            case "de": return [
                [
                    {text: "🧘 Meditationen starten", data: ""}
                ]
            ]

            case "sp": return [
                [
                    {text: "🧘 Empezar las meditaciones", data: ""}
                ]
            ]

            case "uk": return [
                [
                    {text: "🧘 Почати медитації", data: ""}
                ]
            ]

            default: return [
                [
                    {text: "🧘 Начать медитации", data: ""}
                ]
            ]
        }
    }

    endRootCodeButtons(language_code: string) {
        switch (language_code) {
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

    startModeling(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Начать путешествие!", data: ""}
                ]
            ]

            case "en": return [
                [
                    {text: "Start the journey!", data: ""}
                ]
            ]

            case "de": [
                [
                    {text: "Die Reise beginnen!", data: ""}
                ]
            ]

            case "sp": return [
                [
                    {text: " ¡Comenzar el viaje!", data: ""}
                ]
            ]

            case "uk": [
                [
                    {text: "Розпочати подорож!", data: ""}
                ]
            ]

            default: return [
                [
                    {text: "Начать путешествие!", data: ""}
                ]
            ]
        }
    }

    getCard(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Получить карту", data: "get_card"}
                ]
            ]
        
            case "en": return [
                [
                    {text: "Get the card", data: "get_card"}
                ]
            ]
        
            case "de": return [
                [
                    {text: "Karte erhalten", data: "get_card"}
                ]
            ]
        
            case "sp": return [
                [
                    {text: "Obtener la carta", data: "get_card"}
                ]
            ]
        
            case "uk": return [
                [
                    {text: "Отримати карту", data: "get_card"}
                ]
            ]
        
            default: return [
                [
                    {text: "Получить карту", data: "get_card"}
                ]
            ]
        }
    }

    checkPayment(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "ПРОВЕРИТЬ ОПЛАТУ", data: "check_payment"}
                ]
            ]
        
            case "en": return [
                [
                    {text: "CHECK PAYMENT", data: "check_payment"}
                ]
            ]
        
            case "de": return [
                [
                    {text: "ZAHLUNG PRÜFEN", data: "check_payment"}
                ]
            ]
        
            case "sp": return [
                [
                    {text: "VERIFICAR PAGO", data: "check_payment"}
                ]
            ]
        
            case "uk": return [
                [
                    {text: "ПЕРЕВІРИТИ ОПЛАТУ", data: "check_payment"}
                ]
            ]
        
            default: return [
                [
                    {text: "ПРОВЕРИТЬ ОПЛАТУ", data: "check_payment"}
                ]
            ]
        }
    }

    modelingReason(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "✔️Финансы", data: "finance"}
                ],
                [
                    {text: "✔️Отношения", data: "relationships"}
                ],
                [
                    {text: "✔️Здоровье", data: "health"}
                ],
                [
                    {text: "✔️Самореализация", data: "reality"}
                ]
            ]

            case "en": return [
                [
                    {text: "✔️Finance", data: "finance"}
                ],
                [
                    {text: "✔️Relationships", data: "relationships"}
                ],
                [
                    {text: "✔️Health", data: "health"}
                ],
                [
                    {text: "✔️Self-Realization", data: "reality"}
                ]
            ]

            case "de": return [
                [
                    {text: "✔️Finanzen", data: "finance"}
                ],
                [
                    {text: "✔️Beziehungen", data: "relationships"}
                ],
                [
                    {text: "✔️Gesundheit", data: "health"}
                ],
                [
                    {text: "✔️Selbstverwirklichung", data: "reality"}
                ]
            ]

            case "sp": return [
                [
                    {text: "✔️Finanzas", data: "finance"}
                ],
                [
                    {text: "✔️Relaciones", data: "relationships"}
                ],
                [
                    {text: "✔️Salud", data: "health"}
                ],
                [
                    {text: "✔️Autorrealización", data: "reality"}
                ]
            ]

            case "uk": [
                [
                    {text: "✔️Фінанси", data: "finance"}
                ],
                [
                    {text: "✔️Відносини", data: "relationships"}
                ],
                [
                    {text: "✔️Здоров’я", data: "health"}
                ],
                [
                    {text: "✔️Самореалізація", data: "reality"}
                ]
            ]

            default: return [
                [
                    {text: "✔️Финансы", data: "finance"}
                ],
                [
                    {text: "✔️Отношения", data: "relationships"}
                ],
                [
                    {text: "✔️Здоровье", data: "health"}
                ],
                [
                    {text: "✔️Самореализация", data: "reality"}
                ]
            ]
        }
    }

    next(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Дальше", data: "next"}
                ]
            ]

            case "en": return [
                [
                    {text: "Next", data: "next"}
                ]
            ]

            case "de": return [
                [
                    {text: "Weiter", data: "next"}
                ]
            ]

            case "sp": return [
                [
                    {text: "Siguiente", data: "next"}
                ]
            ]

            case "uk": return [
                [
                    {text: "Далі", data: "next"}
                ]
            ]

            default: return [
                [
                    {text: "Дальше", data: "next"}
                ]
            ]
        }
    }

    modelingRoot(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Сама опишу ✍️", data: "solo"}
                ],
                [
                    {text: "Помощь техники 🙏🏻", data: "help"}
                ]
            ]

            case "en": return [
                [
                    {text: "I'll describe myself ✍️", data: "solo"}
                ],
                [
                    {text: "Help with the technique 🙏🏻", data: "help"}
                ]
            ]

            case "de": return [
                [
                    {text: "Ich werde es selbst beschreiben ✍️", data: "solo"}
                ],
                [
                    {text: "Hilfe mit der Technik 🙏🏻", data: "help"}
                ]
            ]

            case "sp": return [
                [
                    {text: "Lo describiré yo mismo ✍️", data: "solo"}
                ],
                [
                    {text: "Ayuda con la técnica 🙏🏻", data: "help"}
                ]
            ]

            case "uk": return [
                [
                    {text: "Сам(-а) опишу ✍️", data: "solo"}
                ],
                [
                    {text: "Допомога техніки 🙏🏻", data: "help"}
                ]
            ]

            default: return [
                [
                    {text: "Сама опишу ✍️", data: "solo"}
                ],
                [
                    {text: "Помощь техники 🙏🏻", data: "help"}
                ]
            ]
        }
    }

    modelingSoloEndOfRoot(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Хочу на тренинг VIP таро💎", data: "vip"}
                ],
                [
                    {text: "Хочу медитацию🧘‍♀️", data: "meditation"}
                ]
            ]

            case "en": return [
                [
                    {text: "I want to attend the VIP Tarot training💎", data: "vip"}
                ],
                [
                    {text: "I want to meditate🧘‍♀️", data: "meditation"}
                ]
            ]

            case "de": return [
                [
                    {text: "Ich möchte am VIP Tarot-Training teilnehmen💎", data: "vip"}
                ],
                [
                    {text: "Ich möchte meditieren🧘‍♀️", data: "meditation"}
                ]
            ]

            case "sp": return [
                [
                    {text: "Quiero asistir al entrenamiento VIP de Tarot💎", data: "vip"}
                ],
                [
                    {text: "Quiero meditar🧘‍♀️", data: "meditation"}
                ]
            ]

            case "uk": return [
                [
                    {text: "Хочу на тренінг VIP таро💎", data: "vip"}
                ],
                [
                    {text: "Хочу медитацію🧘‍♀️", data: "meditation"}
                ]
            ]

            default: return [
                [
                    {text: "Хочу на тренинг VIP таро💎", data: "vip"}
                ],
                [
                    {text: "Хочу медитацию🧘‍♀️", data: "meditation"}
                ]
            ]
        }
    }

    guide(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Гайд", data: "guide"}
                ],
                [
                    {text: "Галерея карт", data: "gallery"}
                ],
                [
                    {text: "Как задать вопрос", data: "ask"}
                ],
                [
                    {text: "Примеры раскладов", data: "examples"}
                ]
            ]

            case "en": return [
                [
                    {text: "Guide", data: "guide"}
                ],
                [
                    {text: "Card gallery", data: "gallery"}
                ],
                [
                    {text: "How to ask a question", data: "ask"}
                ],
                [
                    {text: "Examples of layouts", data: "examples"}
                ]
            ]

            case "de": return [
                [
                    {text: "Leitfaden", data: "guide"}
                ],
                [
                    {text: "Karten-Galerie", data: "gallery"}
                ],
                [
                    {text: "Wie man eine Frage stellt", data: "ask"}
                ],
                [
                    {text: "Beispiele für Layouts", data: "examples"}
                ]
            ]

            case "sp": return [
                [
                    {text: "Guía", data: "guide"}
                ],
                [
                    {text: "Galería de cartas", data: "gallery"}
                ],
                [
                    {text: "Cómo hacer una pregunta", data: "ask"}
                ],
                [
                    {text: "Ejemplos de distribuciones", data: "examples"}
                ]
            ]

            case "uk": return [
                [
                    {text: "Гід", data: "guide"}
                ],
                [
                    {text: "Галерея карт", data: "gallery"}
                ],
                [
                    {text: "Як задати питання", data: "ask"}
                ],
                [
                    {text: "Приклади розкладів", data: "examples"}
                ]
            ]

            default: return [
                [
                    {text: "Гайд", data: "guide"}
                ],
                [
                    {text: "Галерея карт", data: "gallery"}
                ],
                [
                    {text: "Как задать вопрос", data: "ask"}
                ],
                [
                    {text: "Примеры раскладов", data: "examples"}
                ]
            ]
        }
    }

    wantAFullAnalysisFinanceCode(language_code: string) {
        switch (language_code) {
            case "ru": return [
                [
                    {text: "Хочу Полный Анализ финансов", data: ""}
                ]
            ]

            case "en": return [
                [
                    {text: "I want a Full Financial Analysis", data: ""}
                ]
            ]

            case "de": return [
                [
                    {text: "Ich möchte eine vollständige Finanzanalyse", data: ""}
                ]
            ]

            case "sp": return [
                [
                    {text: "Quiero un Análisis Financiero Completo", data: ""}
                ]
            ]

            case "uk": return [
                [
                    {text: "Хочу Повний Аналіз фінансів", data: ""}
                ]
            ]

            default: return [
                [
                    {text: "Хочу Полный Анализ финансов", data: ""}
                ]
            ]
        }
    }

    priceKeyboardsFullCode(lang: string, id: number): any {
        switch (lang){
            case 'ru': return [
                [
                    Markup.button.callback("ЦЕННИК -1", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -2", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -3", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -4", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -5", `priceKeyboardsFullCode:${id}`),
                ]
            ]

            case 'en': return [
                [
                    Markup.button.callback("PRICE -1", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -2", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -3", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -4", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -5", `priceKeyboardsFullCode:${id}`),
                ]
            ]

            case 'de': return [
                [
                    Markup.button.callback("PREISSCHILD -1", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -2", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -3", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -4", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -5", `priceKeyboardsFullCode:${id}`),
                ]
            ]

            case 'sp': return [
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -1", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -2", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -3", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -4", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -5", `priceKeyboardsFullCode:${id}`),
                ]
            ]

            case 'uk': return [
                [
                    Markup.button.callback("ЦІННИК -1", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -2", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -3", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -4", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -5", `priceKeyboardsFullCode:${id}`),
                ]
            ]

            default: return [
                [
                    Markup.button.callback("ЦЕННИК -1", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -2", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -3", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -4", `priceKeyboardsFullCode:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -5", `priceKeyboardsFullCode:${id}`),
                ]
            ]
        }
    }

    priceKeyboardPartner(lang: string, id: number): any {
        switch (lang){
            case 'ru': return [
                [
                    Markup.button.callback("ЦЕННИК -1", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -2", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -3", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -4", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -5", `priceKeyboardPartner:${id}`),
                ]
            ]

            case 'en': return [
                [
                    Markup.button.callback("PRICE -1", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -2", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -3", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -4", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -5", `priceKeyboardPartner:${id}`),
                ]
            ]

            case 'de': return [
                [
                    Markup.button.callback("PREISSCHILD -1", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -2", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -3", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -4", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -5", `priceKeyboardPartner:${id}`),
                ]
            ]

            case 'sp': return [
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -1", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -2", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -3", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -4", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -5", `priceKeyboardPartner:${id}`),
                ]
            ]

            case 'uk': return [
                [
                    Markup.button.callback("ЦІННИК -1", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -2", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -3", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -4", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -5", `priceKeyboardPartner:${id}`),
                ]
            ]

            default: return [
                [
                    Markup.button.callback("ЦЕННИК -1", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -2", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -3", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -4", `priceKeyboardPartner:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -5", `priceKeyboardPartner:${id}`),
                ]
            ]
        }
    }

    priceKeyboardsMonthlyForecast(lang: string, id: number, type: string): any {
        switch (lang){
            case 'ru': return [
                [
                    Markup.button.callback("ЦЕННИК -1", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -2", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -3", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -4", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -5", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ]
            ]

            case 'en': return [
                [
                    Markup.button.callback("PRICE -1", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("PRICE -2", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("PRICE -3", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("PRICE -4", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("PRICE -5", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ]
            ]

            case 'de': return [
                [
                    Markup.button.callback("PREISSCHILD -1", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -2", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -3", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -4", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -5", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ]
            ]

            case 'sp': return [
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -1", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -2", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -3", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -4", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -5", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ]
            ]

            case 'uk': return [
                [
                    Markup.button.callback("ЦІННИК -1", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -2", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -3", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -4", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -5", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ]
            ]

            default: return [
                [
                    Markup.button.callback("ЦЕННИК -1", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -2", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -3", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -4", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -5", `priceKeyboardsMonthlyForecast:${id},${type}`),
                ]
            ]
        }
    }

    priceKeyboardsMonthlyPartnerForecast(lang: string, id: number): any {
        switch (lang){
            case 'ru': return [
                [
                    Markup.button.callback("ЦЕННИК -1", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -2", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -3", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -4", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -5", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ]
            ]
    
            case 'en': return [
                [
                    Markup.button.callback("PRICE -1", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -2", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -3", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -4", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("PRICE -5", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ]
            ]
    
            case 'de': return [
                [
                    Markup.button.callback("PREISSCHILD -1", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -2", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -3", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -4", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("PREISSCHILD -5", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ]
            ]
    
            case 'sp': return [
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -1", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -2", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -3", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -4", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ETIQUETA DE PRECIO -5", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ]
            ]
    
            case 'uk': return [
                [
                    Markup.button.callback("ЦІННИК -1", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -2", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -3", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -4", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦІННИК -5", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ]
            ]
    
            default: return [
                [
                    Markup.button.callback("ЦЕННИК -1", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -2", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -3", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -4", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ],
                [
                    Markup.button.callback("ЦЕННИК -5", `priceKeyboardsMonthlyPartnerForecast:${id}`),
                ]
            ]
        }
    }

    back(language_code: string) {
        switch (language_code) {
            case "ru": return [[{text: "Назад", data: ""}]]
            case "en": return [[{text: "Back", data: ""}]]
            case "de": return [[{text: "Zurück", data: ""}]]
            case "sp": return [[{text:"Atrás", data: ""}]]
            case "uk": return [[{text: "Назад", data: ""}]]
            default: return [[{text: "Назад", data: ""}]]
        }
    }

    partnerRootKeyboard(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Хочу рассчитать совместимость", data: "calculate_compatibility"}
                ],
                [
                    {text: "Вернуться назад", data: "go_back"}
                ]
            ]
    
            case "en": return [
                [
                    {text: "I want to calculate compatibility", data: "calculate_compatibility"}
                ],
                [
                    {text: "Go back", data: "go_back"}
                ]
            ]
    
            case "de": return [
                [
                    {text: "Ich möchte die Kompatibilität berechnen", data: "calculate_compatibility"}
                ],
                [
                    {text: "Zurück", data: "go_back"}
                ]
            ]
    
            case "sp": return [
                [
                    {text: "Quiero calcular la compatibilidad", data: "calculate_compatibility"}
                ],
                [
                    {text: "Volver atrás", data: "go_back"}
                ]
            ]
    
            case "uk": return [
                [
                    {text: "Хочу розрахувати сумісність", data: "calculate_compatibility"}
                ],
                [
                    {text: "Повернутися назад", data: "go_back"}
                ]
            ]
    
            default: return [
                [
                    {text: "Хочу рассчитать совместимость", data: "calculate_compatibility"}
                ],
                [
                    {text: "Вернуться назад", data: "go_back"}
                ]
            ]
        }
    }

    monthKeyboard(language_code: string) {  
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Январь", data: "january"}
                ],
                [
                    {text: "Февраль", data: "february"}
                ],
                [
                    {text: "Март", data: "march"}
                ],
                [
                    {text: "Апрель", data: "april"}
                ],
                [
                    {text: "Май", data: "may"}
                ],
                [
                    {text: "Июнь", data: "june"}
                ],
                [
                    {text: "Июль", data: "july"}
                ],
                [
                    {text: "Август", data: "august"}
                ],
                [
                    {text: "Сентябрь", data: "september"}
                ],
                [
                    {text: "Октябрь", data: "october"}
                ],
                [
                    {text: "Ноябрь", data: "november"}
                ],
                [
                    {text: "Декабрь", data: "december"}
                ]
            ]
    
            case "en": return [
                [
                    {text: "January", data: "january"}
                ],
                [
                    {text: "February", data: "february"}
                ],
                [
                    {text: "March", data: "march"}
                ],
                [
                    {text: "April", data: "april"}
                ],
                [
                    {text: "May", data: "may"}
                ],
                [
                    {text: "June", data: "june"}
                ],
                [
                    {text: "July", data: "july"}
                ],
                [
                    {text: "August", data: "august"}
                ],
                [
                    {text: "September", data: "september"}
                ],
                [
                    {text: "October", data: "october"}
                ],
                [
                    {text: "November", data: "november"}
                ],
                [
                    {text: "December", data: "december"}
                ]
            ]
    
            case "de": return [
                [
                    {text: "Januar", data: "january"}
                ],
                [
                    {text: "Februar", data: "february"}
                ],
                [
                    {text: "März", data: "march"}
                ],
                [
                    {text: "April", data: "april"}
                ],
                [
                    {text: "Mai", data: "may"}
                ],
                [
                    {text: "Juni", data: "june"}
                ],
                [
                    {text: "Juli", data: "july"}
                ],
                [
                    {text: "August", data: "august"}
                ],
                [
                    {text: "September", data: "september"}
                ],
                [
                    {text: "Oktober", data: "october"}
                ],
                [
                    {text: "November", data: "november"}
                ],
                [
                    {text: "Dezember", data: "december"}
                ]
            ]
    
            case "sp": return [
                [
                    {text: "Enero", data: "january"}
                ],
                [
                    {text: "Febrero", data: "february"}
                ],
                [
                    {text: "Marzo", data: "march"}
                ],
                [
                    {text: "Abril", data: "april"}
                ],
                [
                    {text: "Mayo", data: "may"}
                ],
                [
                    {text: "Junio", data: "june"}
                ],
                [
                    {text: "Julio", data: "july"}
                ],
                [
                    {text: "Agosto", data: "august"}
                ],
                [
                    {text: "Septiembre", data: "september"}
                ],
                [
                    {text: "Octubre", data: "october"}
                ],
                [
                    {text: "Noviembre", data: "november"}
                ],
                [
                    {text: "Diciembre", data: "december"}
                ]
            ]
    
            case "uk": return [
                [
                    {text: "Січень", data: "january"}
                ],
                [
                    {text: "Лютий", data: "february"}
                ],
                [
                    {text: "Березень", data: "march"}
                ],
                [
                    {text: "Квітень", data: "april"}
                ],
                [
                    {text: "Травень", data: "may"}
                ],
                [
                    {text: "Червень", data: "june"}
                ],
                [
                    {text: "Липень", data: "july"}
                ],
                [
                    {text: "Серпень", data: "august"}
                ],
                [
                    {text: "Вересень", data: "september"}
                ],
                [
                    {text: "Жовтень", data: "october"}
                ],
                [
                    {text: "Листопад", data: "november"}
                ],
                [
                    {text: "Грудень", data: "december"}
                ]
            ]
    
            default: return [
                [
                    {text: "Январь", data: "january"}
                ],
                [
                    {text: "Февраль", data: "february"}
                ],
                [
                    {text: "Март", data: "march"}
                ],
                [
                    {text: "Апрель", data: "april"}
                ],
                [
                    {text: "Май", data: "may"}
                ],
                [
                    {text: "Июнь", data: "june"}
                ],
                [
                    {text: "Июль", data: "july"}
                ],
                [
                    {text: "Август", data: "august"}
                ],
                [
                    {text: "Сентябрь", data: "september"}
                ],
                [
                    {text: "Октябрь", data: "october"}
                ],
                [
                    {text: "Ноябрь", data: "november"}
                ],
                [
                    {text: "Декабрь", data: "december"}
                ]
            ]
        }
    }

    yesOrNo(language_code: string) {
        switch(language_code) {
            case "ru": return [[{text: "Да", data: "yes"}, {text: "Нет", data: "no"}]]
            case "en": return [[{text: "Yes", data: "yes"}, {text: "No", data: "no"}]]
            case "de": return [[{text: "Ja", data: "yes"}, {text: "Nein", data: "no"}]]
            case "sp": return [[{text: "Si", data: "yes"}, {text: "No", data: "no"}]]
            case "uk": return [[{text: "Так", data: "yes"}, {text: "Ні", data: "no"}]]
            default: return [[{text: "Yes", data: "yes"}, {text: "No", data: "no"}]]
        }
    }

    endRootPartnerCompatibility(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Купить продукт", data: "buy_product"}
                ],
                [
                    {text: "Получить партнерский прогноз на месяц", data: "partner_forecast_month"}
                ],
                [
                    {text: "Вернуться назад", data: "go_back"}
                ]
            ]
    
            case "en": return [
                [
                    {text: "Buy product", data: "buy_product"}
                ],
                [
                    {text: "Get partner forecast for the month", data: "partner_forecast_month"}
                ],
                [
                    {text: "Go back", data: "go_back"}
                ]
            ]
    
            case "de": return [
                [
                    {text: "Produkt kaufen", data: "buy_product"}
                ],
                [
                    {text: "Partnerprognose für den Monat erhalten", data: "partner_forecast_month"}
                ],
                [
                    {text: "Zurück", data: "go_back"}
                ]
            ]
    
            case "sp": return [
                [
                    {text: "Comprar producto", data: "buy_product"}
                ],
                [
                    {text: "Obtener pronóstico de pareja para el mes", data: "partner_forecast_month"}
                ],
                [
                    {text: "Regresar", data: "go_back"}
                ]
            ]
    
            case "uk": return [
                [
                    {text: "Купити продукт", data: "buy_product"}
                ],
                [
                    {text: "Отримати партнерський прогноз на місяць", data: "partner_forecast_month"}
                ],
                [
                    {text: "Повернутись назад", data: "go_back"}
                ]
            ]
    
            default: return [
                [
                    {text: "Купить продукт", data: "buy_product"}
                ],
                [
                    {text: "Получить партнерский прогноз на месяц", data: "partner_forecast_month"}
                ],
                [
                    {text: "Вернуться назад", data: "go_back"}
                ]
            ]
        }
    }

    endRootForecast(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Купить продукт", data: "buy_product"}
                ],
                [
                    {text: "Вернуться назад", data: "go_back"}
                ]
            ]
    
            case "en": return [
                [
                    {text: "Buy product", data: "buy_product"}
                ],
                [
                    {text: "Go back", data: "go_back"}
                ]
            ]
    
            case "de": return [
                [
                    {text: "Produkt kaufen", data: "buy_product"}
                ],
                [
                    {text: "Zurück", data: "go_back"}
                ]
            ]
    
            case "sp": return [
                [
                    {text: "Comprar producto", data: "buy_product"}
                ],
                [
                    {text: "Regresar", data: "go_back"}
                ]
            ]
    
            case "uk": return [
                [
                    {text: "Купити продукт", data: "buy_product"}
                ],
                [
                    {text: "Повернутись назад", data: "go_back"}
                ]
            ]
    
            default: return [
                [
                    {text: "Купить продукт", data: "buy_product"}
                ],
                [
                    {text: "Вернуться назад", data: "go_back"}
                ]
            ]
        }
    }

    getPartnerCompatibilityForecast(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Получить Партнерский Прогноз", data: "partner_forecast"}
                ]
            ]
    
            case "en": return [
                [
                    {text: "Get Partner Forecast", data: "partner_forecast"}
                ]
            ]
    
            case "de": return [
                [
                    {text: "Partnerprognose erhalten", data: "partner_forecast"}
                ]
            ]
    
            case "sp": return [
                [
                    {text: "Obtener pronóstico de pareja", data: "partner_forecast"}
                ]
            ]
    
            case "uk": return [
                [
                    {text: "Отримати Партнерський Прогноз", data: "partner_forecast"}
                ]
            ]
    
            default: return [
                [
                    {text: "Получить Партнерский Прогноз", data: "partner_forecast"}
                ]
            ]
        }
    }

    watchVideoForBeginners(language_code: string) {
        switch(language_code) {
            case "ru": return [
                [
                    {text: "Смотреть", data: ""}
                ]
            ]
    
            case "en": return [
                [
                    {text: "Watch", data: ""}
                ]
            ]
    
            case "de": return [
                [
                    {text: "Ansehen", data: ""}
                ]
            ]
    
            case "sp": return [
                [
                    {text: "Ver", data: ""}
                ]
            ]
    
            case "uk": return [
                [
                    {text: "Дивитись", data: ""}
                ]
            ]
    
            default: return [
                [
                    {text: "Смотреть", data: ""}
                ]
            ]
        }
    }
    
}

export default new Keyboard();