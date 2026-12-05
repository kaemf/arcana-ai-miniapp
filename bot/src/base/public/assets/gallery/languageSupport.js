function CheckLanguageSupport(lang){
    const languages = ['en', 'ru'];

    return languages.includes(lang) ? lang : 'ru';
}