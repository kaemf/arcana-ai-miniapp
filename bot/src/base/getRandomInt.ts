export default function getRandomInt(min: number, max: number): number {
    // Округляем нижнюю границу до ближайшего целого и увеличиваем верхнюю на 1
    min = Math.ceil(min);
    max = Math.floor(max);
    // Возвращаем случайное целое число в диапазоне [min, max]
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  