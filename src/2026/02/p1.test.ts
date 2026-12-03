import { expect, test } from 'bun:test'
import { solve } from './p1.ts'

test('test solve input function', () => {
    expect(solve('obbvb')).toBe(16)
    expect(solve('roygbv')).toBe(11)
    expect(solve('vbgyor')).toBe(30)
    expect(solve('vvvvvv')).toBe(35)
})
