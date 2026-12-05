import { Markup } from "telegraf";
type HideableIKBtn = ReturnType<typeof Markup.button.callback>;

export const nextBeginnerButton = (lang: string): HideableIKBtn[][] => {
    let next = '';

    switch (lang) {
        case 'ru': next = 'Далее'; break;
        case 'en': next = 'Next'; break;
        case 'de': next = 'Weiter'; break;
        case 'es':
        case 'sp': next = 'Siguiente'; break;
        case 'uk': next = 'Далі'; break;
        default: next = 'Next'; break;
    }
    
    return [
        [
            Markup.button.callback(next, `beginners`),
        ]
    ];
};