import getRandomInt from "./getRandomInt";

export default function GetCardCombination(count: 2 | 3 = 3): {
  toUrl: string;
  toGPT: string;
  toNativeuse: number[];
} {
  const cards: number[] = [];

  while (cards.length < count) {
    const card = getRandomInt(1, 78);
    if (!cards.includes(card)) {
      cards.push(card);
    }
  }

  return { toUrl: cards.join("_"), toGPT: cards.join(", "), toNativeuse: cards };
}
