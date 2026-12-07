import { expect, test } from 'bun:test'
import { solve, solveBarcode } from './p1.ts'
import input from './input.test.txt'

test('test solve input function', () => {
    expect(solveBarcode('rgbrgbrgbr')).toBe(3)
    expect(solveBarcode('?rv')).toBe(2)
    expect(solveBarcode('o??v???y')).toBe(5)
    expect(solveBarcode('??bg?v??')).toBe(4)
    expect(solveBarcode('??b?????')).toBe(1)
    expect(solveBarcode('???')).toBe(1)
    expect(solve(input)).toBe(16)
})
