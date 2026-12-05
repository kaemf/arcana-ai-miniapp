const textW = {
    "ru": `Итак, вы получили индивидуальный пакет рекомендаций как в общем по различным сферам жизни, так и по усилению вашей личности для более счастливой и успешной жизни✨\n
Давайте продолжим и испытаем силу предложенных трансформирующих состояние медитаций прямо сейчас🙏🏻\n
Вначале ознакомьтесь с инструкцией по их использованию⬇️`,

    "en": `So, you have received a personalized package of recommendations, both in various areas of life and for enhancing your personality for a happier and more successful life✨\n
Let’s continue and experience the power of the transformative state meditations right now🙏🏻\n
First, familiarize yourself with the instructions on how to use them⬇️`,

    "de": `Sie haben also ein individuelles Empfehlungspaket erhalten, sowohl in verschiedenen Lebensbereichen als auch zur Stärkung Ihrer Persönlichkeit für ein glücklicheres und erfolgreicheres Leben✨\n
Lassen Sie uns weitermachen und die Kraft der vorgeschlagenen, transformationsfördernden Meditationen jetzt gleich erleben🙏🏻\n
Zuerst machen Sie sich mit der Anleitung zu ihrer Anwendung vertraut⬇️`,

    "sp": `Entonces, has recibido un paquete personalizado de recomendaciones, tanto en las distintas áreas de la vida como para fortalecer tu personalidad para una vida más feliz y exitosa✨\n
Continuemos y experimentemos el poder de las meditaciones transformadoras del estado ahora mismo🙏🏻\n
Primero, familiarízate con las instrucciones para su uso⬇️`,

    "uk": `Отже, ви отримали індивідуальний пакет рекомендацій як загалом по різним сферам життя, так і для посилення вашої особистості для більш щасливого і успішного життя✨\n
Продовжимо і випробуємо силу запропонованих медитацій для трансформації стану просто зараз🙏🏻\n
Спершу ознайомтесь з інструкцією щодо їх використання⬇️`
}

const keyboard = (language_code) => {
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