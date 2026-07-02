// ==========================================
// Задание 1: Стрелочная функция суммы четных чисел
// ==========================================

export const sumEvenNumbers = (numbers: number[]): number => {
  return numbers
    .filter((num) => num % 2 === 0)
    .reduce((sum, current) => sum + current, 0);
};

console.log("--- Задание 1 ---");
const nums = [1, 2, 3, 4, 5, 6];
console.log(`Сумма четных чисел из [${nums}]:`, sumEvenNumbers(nums));

// ==========================================
// Задание 2: Интерфейс для функции (String -> Boolean)
// ==========================================

export interface StringToBooleanFunction {
  (str: string): boolean;
}

export const isEmptyString: StringToBooleanFunction = (str) => {
  return str.trim().length === 0;
};

console.log("\n--- Задание 2 ---");
console.log("Строка '' пустая?:", isEmptyString(""));
console.log("Строка 'Привет' пустая?:", isEmptyString("Привет"));

// ==========================================
// Задание 3: Тип для функции сравнения двух строк
// ==========================================

export type CompareStrings = (str1: string, str2: string) => boolean;

export const areStringsEqual: CompareStrings = (str1, str2) => {
  return str1 === str2;
};

console.log("\n--- Задание 3 ---");
console.log("Равны ли 'apple' и 'apple'?:", areStringsEqual("apple", "apple"));
console.log(
  "Равны ли 'apple' и 'orange'?:",
  areStringsEqual("apple", "orange"),
);

// ==========================================
// Задание 4: Обобщенная функция getLastElement (Generics)
// ==========================================

export function getLastElement<T>(array: T[]): T | undefined {
  return array[array.length - 1];
}

console.log("\n--- Задание 4 ---");
const stringArray = ["первый", "второй", "последний"];
const numberArray = [10, 20, 30, 42];

console.log("Последний элемент массива строк:", getLastElement(stringArray));
console.log("Последний элемент массива чисел:", getLastElement(numberArray));

// ==========================================
// Задание 5: Обобщенная функция makeTriple
// ==========================================

export function makeTriple<T>(arg1: T, arg2: T, arg3: T): T[] {
  return [arg1, arg2, arg3];
}

console.log("\n--- Задание 5 ---");
const tripleNumbers = makeTriple(1, 2, 3);
const tripleStrings = makeTriple("раз", "два", "три");

console.log("Тройка чисел:", tripleNumbers);
console.log("Тройка строк:", tripleStrings);
