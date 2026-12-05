type Button = {
    text: string;
    data?: string;
};

type Keyboard = Button[][];

export default function GetGlobalAnswer(keyboard: Keyboard, input: string) {
    for (const row of keyboard) {
        const button = row.find(b => b.text === input);
        if (button) {
            return button.data;
        }
    }
    return undefined;
}