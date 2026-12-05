export default function ModelingDescriptionPrompt(stage: number, lang: string, card: string, type: string, ask?: string){
    if (stage === 1) {
        switch (lang){
            case "ru": 
                return `Выпала карта ${card} и пользователь выбрал ${type}. Нужно чтобы ты сделал к этому описание, но не упоминай название карты и то что он выбрал. Сделай кратко и слегка загадочно и призови нажать на кнопку ниже, чтобы посмотреть карту.`;
    
            case "en": 
                return `The card ${card} was drawn, and the user chose ${type}. You need to create a description for this, but do not mention the name of the card or what was chosen. Make it brief, slightly mysterious, and encourage pressing the button below to see the card.`;
    
            case "de": 
                return `Die Karte ${card} wurde gezogen, und der Benutzer hat ${type} gewählt. Du sollst eine Beschreibung dazu erstellen, ohne den Namen der Karte oder die Auswahl zu erwähnen. Mach es kurz, leicht geheimnisvoll und fordere auf, die Schaltfläche unten zu drücken, um die Karte anzusehen.`;
    
            case "es":
            case "sp":
                return `Se sacó la carta ${card} y el usuario eligió ${type}. Necesitas hacer una descripción para esto, pero no menciones el nombre de la carta ni lo que eligió. Hazlo breve, algo misterioso, e invita a presionar el botón de abajo para ver la carta.`;
    
            case "uk": 
                return `Випала карта ${card}, і користувач обрав ${type}. Потрібно, щоб ти створив опис до цього, але не згадуй назву карти і те, що він обрав. Зроби коротко, трохи загадково та заклич натиснути кнопку нижче, щоб побачити карту.`;
    
            default: return `Выпала карта ${card} и пользователь выбрал ${type}. Нужно чтобы ты сделал к этому описание, но не упоминай название карты и то что он выбрал. Сделай кратко и слегка загадочно и призови нажать на кнопку ниже, чтобы посмотреть карту.`;
        }
    }
    else if (stage === 2){
        if (!ask) throw new Error("ask is required");
        switch (lang){
            case "ru": 
                return `Ты — эксперт в таро. На основе следующей информации:
	1.	Контекст вопроса пользователя: ${ask}.
	2.	Символика и энергия карты: ${card}.

Составь краткий ответ, описывающий, что может препятствовать достижению цели. Не упоминай слово ‘карта’ или её название в тексте. Заверши ответ фразой: ‘Нажмите на кнопку, чтобы узнать больше.’ Ответ должен быть простым и понятным`;
    
            case "en": 
                return `“You are a tarot expert. Based on the following information:
	1.	User’s question context: ${ask}.
	2.	Symbolism and energy of the card: ${card}.

Provide a concise answer describing what might hinder achieving the goal. Do not mention the word ‘card’ or its name in the text. End the response with: ‘Click the button to learn more.’ The answer should be simple and clear.`;
    
            case "de": 
                return `Du bist ein Tarot-Experte. Basierend auf den folgenden Informationen:
	1.	Kontext der Frage des Nutzers: ${ask}.
	2.	Symbolik und Energie der Karte: ${card}.

Gib eine kurze Antwort, die beschreibt, was das Erreichen des Ziels behindern könnte. Erwähne weder das Wort ‘Karte’ noch deren Namen im Text. Beende die Antwort mit: ‘Klicken Sie auf die Schaltfläche, um mehr zu erfahren.’ Die Antwort sollte einfach und verständlich sein.`;
    
            case "es":
            case "sp":
                return `Eres un experto en tarot. Basándote en la siguiente información:
	1.	Contexto de la pregunta del usuario: ${ask}.
	2.	Simbolismo y energía de la carta: ${card}.

Proporciona una respuesta breve que describa qué podría obstaculizar el logro del objetivo. No menciones la palabra ‘carta’ ni su nombre en el texto. Termina la respuesta con: ‘Haz clic en el botón para saber más.’ La respuesta debe ser simple y clara.`;
    
            case "uk": 
                return `Ти — експерт із таро. На основі наступної інформації:
	1.	Контекст запитання користувача: ${ask}.
	2.	Символіка та енергія карти: ${card}.

Склади коротку відповідь, яка описує, що може перешкоджати досягненню мети. Не згадуй слово ‘карта’ чи її назву в тексті. Заверши відповідь фразою: ‘Натисніть на кнопку, щоб дізнатися більше.’ Відповідь має бути простою та зрозумілою.`;
    
            default: return `Ты — эксперт в таро. На основе следующей информации:
            1.	Контекст вопроса пользователя: ${ask}.
            2.	Символика и энергия карты: ${card}.
        
        Составь краткий ответ, описывающий, что может препятствовать достижению цели. Не упоминай слово ‘карта’ или её название в тексте. Заверши ответ фразой: ‘Нажмите на кнопку, чтобы узнать больше.’ Ответ должен быть простым и понятным`;
        }
    }
}