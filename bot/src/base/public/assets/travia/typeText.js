async function typeText(element, text, needToSendMessage, data = {}) {
    if (!element) return;

    const safeText = typeof text === 'string' ? text : String(text ?? '');
    element.textContent = '';

    let i = 0;
    const typing = setInterval(async () => {
        if (i < safeText.length) {
            const ch = safeText.charAt(i);
            if (ch === '\n') {
                element.appendChild(document.createElement('br'));
            } else {
                element.appendChild(document.createTextNode(ch));
            }
            i++;
        } else {
            clearInterval(typing);
            if (needToSendMessage) {
                await SendBotMessage(
                    data.userId,
                    data.text,
                    data.state,
                    data.keyboard ? data.keyboard : []
                );
            }
        }
    }, 25);
}
