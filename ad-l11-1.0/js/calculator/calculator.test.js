const calculator = require('./calculator');

// add()
test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

// subtract()
test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});

// multiply()
test('multiply 3 * 5 to equal 15', () => {
  expect(calculator.multiply(3, 5)).toBe(15);
});

test('multiply -2 * 4 to equal -8', () => {
  expect(calculator.multiply(-2, 4)).toBe(-8);
});

// divide()
test('divide 10 / 2 to equal 5', () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

test('divide 20 / -4 to equal -5', () => {
  expect(calculator.divide(20, -4)).toBe(-5);
});

// División por 0
test('divide by 0 should throw error', () => {
  expect(() => calculator.divide(5, 0)).toThrow('División por cero');
});

test('divide by 0 should throw error', () => {
  expect(() => calculator.divide(10, 0)).toThrow('División por cero');
});

