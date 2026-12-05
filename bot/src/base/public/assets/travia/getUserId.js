function getQueryParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        userId: params.get('userId'),
        lang: params.get('lang') || 'ru',
        cards: params.get('cards'),
        stage: params.get('stage'),
        card: params.get('card'),
        nextState: params.get('nextState'),
        idForm: params.get('idForm'),
        client_cards: params.get('client_cards'),
        partner_cards: params.get('partner_cards'),
        bot: params.get('bot'),
    };
}
