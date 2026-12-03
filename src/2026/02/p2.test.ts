import { expect, test } from 'bun:test'
import { solve } from './p2.ts'

test('test solve input function', () => {
    expect(solve('rybryb')).toBe(32)
    expect(solve('vrvbvg')).toBe(33)
    expect(solve('groovyyoyo')).toBe(55)
    expect(solve('roygbvroygbvroygbv')).toBe(103)
})
