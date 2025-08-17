import { capitalize } from './capitalize';
import { reverseString } from './reverseString'
import Calculator from './calculator'
import { caesarCipher } from './caesarCipher';
import { analyzeArray } from './analyzeArray';

// Capitalize
test('capitalize first letter', () => {
  expect(capitalize("capitalized")).toBe('Capitalized');
});

// Reverse String
test('reverse string', () => {
  expect(reverseString('this string is reversed!')).toBe('!desrever si gnirts siht');
})

// Calculator
const calculator = new Calculator();
test('calculator add', () => {
  expect(calculator.add(3, 6)).toBe(9);
})

test('calculator subtract', () => {
  expect(calculator.subtract(18, 5)).toBe(13);
})

test('calculator divide', () => {
  expect(calculator.divide(50, 5)).toBe(10);
})

test('calculator multiply', () => {
  expect(calculator.multiply(12, 5)).toBe(60);
})

// Caesar Cipher
test('caesar cipher 1', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc');
})

test('caesar cipher 2', () => {
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
})

test('caesar cipher 3', () => {
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
})

// Analyze Array
test('analyze array', () => {
  expect(analyzeArray([1,8,3,4,2,6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6
  });
})