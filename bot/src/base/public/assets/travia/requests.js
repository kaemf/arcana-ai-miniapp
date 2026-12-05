function getTelegramAuthHeaders(includeJson = false) {
    const headers = {};
    if (includeJson) {
        headers['Content-Type'] = 'application/json';
    }
    const initData = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp.initData : '';
    if (initData) {
        headers['X-Telegram-Init-Data'] = initData;
    }
    return headers;
}

async function getData(userId) {
    try {
        const response = await fetch(`/api/get?userId=${encodeURIComponent(userId)}`, {
            headers: getTelegramAuthHeaders(false)
        });
        if (response.ok) {
            return response.json();
        }
        return { value: {} };
    } catch (error) {
        console.error('getData error:', error);
        return { value: {} };
    }
}

async function setData(userId, key, value) {
    const response = await fetch('/api/post', {
        method: 'POST',
        headers: getTelegramAuthHeaders(true),
        body: JSON.stringify({ userId, key, value })
    });
    if (response.ok) {
        return response.json();
    }
    return response.statusText;
}

async function getGPTAnswer(prompt) {
    try {
        const response = await fetch('/api/getPrediction', {
            method: 'POST',
            headers: getTelegramAuthHeaders(true),
            body: JSON.stringify({ prompt })
        });

        if (!response.ok) {
            return `HTTP Error: ${response.status}`;
        }

        const data = await response.json();
        const text = typeof data.prediction === 'string' ? data.prediction : '';
        return text.replace(/\*\*/g, '').replace(/##/g, '');
    } catch (error) {
        console.error('getGPTAnswer error:', error);
        return 'Request failed. Please try again.';
    }
}

async function SendBotMessage(userID, message, state, keyboard) {
    const response = await fetch('/system/sendLocalMessage', {
        method: 'POST',
        headers: getTelegramAuthHeaders(true),
        body: JSON.stringify(keyboard ? { userID, message, state, keyboard } : { userID, message, state })
    });
    if (response.ok) {
        return response.json();
    }
    return response.statusText;
}

async function writeNewGPTAnswer(id, gpt) {
    const response = await fetch('/answers/post', {
        method: 'POST',
        headers: getTelegramAuthHeaders(true),
        body: JSON.stringify({ id, gpt })
    });
    if (response.ok) {
        return response.json();
    }
    return response.statusText;
}

async function getGPTAnswerById(id) {
    const response = await fetch('/answers/get', {
        method: 'POST',
        headers: getTelegramAuthHeaders(true),
        body: JSON.stringify({ id })
    });
    if (response.ok) {
        const data = await response.json();
        return data.value;
    }
    return null;
}
