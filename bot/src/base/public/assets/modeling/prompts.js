const GPTPrompts = {
    ru: {
        1: (inputMessage, card) => `Прочитай сообщение - ${inputMessage}. Выпала карта - ${card}. Опиши эту ситуацию опираясь на присланное сообщение. Чтобы было видно ситуацию как-бы со стороны. Представь, что ты психолог или терапевт ( но, в ответах свою профессию это не указывай)
работающий с клиентом, и тебе важно помочь человеку разобраться с его ситуацией отражай клиенту его собственные слова, но, более грамотно структурировав это. Чтобы человеку было легче понять, что с ним происходит. Пиши эмоционально, Максимально простым, понятным языком, чтобы он был ясен самым простым людям. Объем текста примерно 1000 знаков`,

        2: (firstInputMessage, actualInputMessage, actualCard) => `Представь, что ты психолог, терапевт, таролог и НЛП мастер (но не сообщай об этом!) сравни то, что человек написал в сообщении (${firstInputMessage}) с тем, что он хочет получить в сообщении (${actualInputMessage}).
С какими препятствиями может человек столкнуться на пути к этому? 
Развитие каких личных качеств и навыков могут ему помочь получить задуманное? Что ты ему посоветуешь?
Выпала карта - ${actualCard}. 
Пришли эту карту и текст объемом около 1000 знаков`
    },

    en: {
        1: (inputMessage, card) => `Read the message - ${inputMessage}. The card drawn is - ${card}. Describe the situation based on the message. It should show the situation as if from the outside. Imagine you are a psychologist or therapist (but do not mention your profession in the responses) working with a client, and it's important for you to help the person understand their situation. Reflect their own words, but structure them more clearly. This should help the person better understand what is happening to them. Write emotionally, in the simplest, most understandable language so that even the most ordinary people can comprehend it. The text should be around 1000 characters.`,

        2: (firstInputMessage, actualInputMessage, actualCard) => `Imagine you are a psychologist, therapist, tarot reader, and NLP master (but do not mention this!) Compare what the person wrote in the message (${firstInputMessage}) with what they want to receive in the message (${actualInputMessage}). What obstacles might the person face on their way to achieving this? What personal qualities and skills can help them achieve what they want? What would you advise them? The card drawn is - ${actualCard}. Send this card and a text of about 1000 characters.`
    },

    de: {
        1: (inputMessage, card) => `Lies die Nachricht - ${inputMessage}. Die gezogene Karte ist - ${card}. Beschreibe die Situation basierend auf der Nachricht. Sie sollte die Situation von außen zeigen. Stell dir vor, du bist ein Psychologe oder Therapeut (aber erwähne deine Profession nicht in den Antworten), der mit einem Klienten arbeitet, und es ist wichtig, der Person zu helfen, ihre Situation zu verstehen. Spiegele ihre eigenen Worte wider, aber strukturiere sie klarer. Das soll der Person helfen, besser zu verstehen, was mit ihr passiert. Schreibe emotional und in der einfachsten, verständlichsten Sprache, damit es auch ganz einfache Menschen verstehen können. Der Text sollte etwa 1000 Zeichen lang sein.`,

        2: (firstInputMessage, actualInputMessage, actualCard) => `Stell dir vor, du bist Psychologe, Therapeut, Tarot-Leser und NLP-Meister (aber erwähne das nicht!). Vergleiche, was die Person in der Nachricht geschrieben hat (${firstInputMessage}) mit dem, was sie in der Nachricht erhalten möchte (${actualInputMessage}). Mit welchen Hindernissen könnte die Person auf ihrem Weg dorthin konfrontiert werden? Welche persönlichen Qualitäten und Fähigkeiten könnten ihr helfen, das zu erreichen, was sie möchte? Was würdest du ihr raten? Die gezogene Karte ist - ${actualCard}. Sende diese Karte und einen Text von etwa 1000 Zeichen.`
    },

    sp: {
        1: (inputMessage, card) => `Lee el mensaje - ${inputMessage}. La carta que salió es - ${card}. Describe la situación basada en el mensaje. Debe mostrar la situación como si fuera desde fuera. Imagina que eres un psicólogo o terapeuta (pero no menciones tu profesión en las respuestas) que trabaja con un cliente, y es importante que ayudes a la persona a entender su situación. Refleja sus propias palabras, pero estructúralas de manera más clara. Esto debería ayudar a la persona a comprender mejor lo que le está ocurriendo. Escribe de manera emocional, con el lenguaje más simple y comprensible, para que incluso las personas más sencillas lo entiendan. El texto debe tener alrededor de 1000 caracteres.`,

        2: (firstInputMessage, actualInputMessage, actualCard) => `Imagina que eres psicólogo, terapeuta, lector de tarot y maestro de PNL (¡pero no lo menciones!). Compara lo que la persona escribió en el mensaje (${firstInputMessage}) con lo que quiere recibir en el mensaje (${actualInputMessage}). ¿Con qué obstáculos podría encontrarse la persona en su camino hacia esto? ¿Qué cualidades personales y habilidades podrían ayudarle a lograr lo que desea? ¿Qué le aconsejarías? La carta que salió es - ${actualCard}. Envía esta carta y un texto de aproximadamente 1000 caracteres.`
    },

    uk: {
        1: (inputMessage, card) => `Прочитай повідомлення - ${inputMessage}. Випала карта - ${card}. Опиши цю ситуацію, спираючись на надіслане повідомлення. Ситуація має виглядати наче збоку. Уяви, що ти психолог або терапевт (але не вказуй свою професію у відповідях), який працює з клієнтом, і тобі важливо допомогти людині розібратися в її ситуації. Відобрази її власні слова, але структуровано та зрозуміло. Це допоможе людині краще зрозуміти, що з нею відбувається. Пиши емоційно, максимально простими та зрозумілими словами, щоб це було зрозуміло навіть найбільш простим людям. Обсяг тексту приблизно 1000 символів.`,

        2: (firstInputMessage, actualInputMessage, actualCard) => `Уяви, що ти психолог, терапевт, таролог і майстер НЛП (але не згадуй про це!). Порівняй те, що людина написала в повідомленні (${firstInputMessage}), з тим, що вона хоче отримати в повідомленні (${actualInputMessage}). З якими перешкодами може зіткнутися людина на шляху до цього? Розвиток яких особистих якостей і навичок може допомогти їй досягти задуманого? Що ти їй порадиш? Випала карта - ${actualCard}. Надішли цю карту і текст обсягом близько 1000 символів.`
    }
}