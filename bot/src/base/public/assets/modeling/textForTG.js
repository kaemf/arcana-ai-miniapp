const _keyboardContinue = (language_code, stage) => {
    if (stage === 1){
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
    else if (stage === 2){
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
}

const afterCard = {
    ru: {
        1: `Итак, это карта отражает вашу текущую ситуацию.
Понимать происходящее - это 50% успеха!
Но, что с этим делать и какое решение принять🧐?
Давайте смотреть дальше!`,

        2: `Итак, это карта отражает, что бы вы хотели вместо того, что сейчас происходит, или решение, которое бы вас устроило. Давайте продолжим🙌🏻 Я выберу сейчас карту, которая покажет возможные препятствия и подскажет, как их преодолеть🔎`
    },

    en: {
        1: `So, this card reflects your current situation.
Understanding what's happening is 50% of success!
But what to do with it and what decision to make🧐? 
Let's keep looking further!`,

        2: `So, this card reflects what you want instead of what's happening now, or a solution that would satisfy you. Let's continue🙌🏻 I will now choose a card that shows possible obstacles and suggests how to overcome them🔎`
    },

    de: {
        1: `Also, diese Karte spiegelt Ihre aktuelle Situation wider.
Das Verstehen der Situation ist 50 % des Erfolgs!
Aber was tun und welche Entscheidung treffen🧐?
Schauen wir weiter!`,

        2: `Also, diese Karte spiegelt wider, was Sie anstelle der aktuellen Situation wollen oder eine Lösung, die Sie zufriedenstellen würde. Lassen Sie uns weitermachen🙌🏻 Ich werde jetzt eine Karte auswählen, die mögliche Hindernisse aufzeigt und Hinweise gibt, wie man sie überwinden kann🔎`
    },

    sp: {
        1: `Entonces, esta carta refleja tu situación actual.
¡Entender lo que sucede es el 50% del éxito!
Pero, ¿qué hacer con ello y qué decisión tomar🧐?
¡Veamos más allá!`,

        2: `Entonces, esta carta refleja lo que deseas en lugar de lo que está sucediendo ahora, o una solución que te satisfaría. Continuemos🙌🏻 Ahora elegiré una carta que muestre posibles obstáculos y sugiera cómo superarlos🔎`
    },

    uk: {
        1: `Отже, ця карта відображає вашу поточну ситуацію.
Розуміти, що відбувається — це 50% успіху!
Але що з цим робити і яке рішення прийняти🧐?
Давайте дивитися далі!`,

        2: `Отже, ця карта відображає те, що ви хотіли б замість того, що зараз відбувається, або рішення, яке б вас влаштувало. Давайте продовжимо🙌🏻 Я оберу зараз карту, яка покаже можливі перешкоди і підкаже, як їх подолати🔎`
    }
}