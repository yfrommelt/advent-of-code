import { expect, test } from 'bun:test'
import { solve } from './p1.ts'

test('test solve input function', () => {
    expect(solve('#...#\n' + '.....\n' + '.....\n' + '.....\n' + '#...#')).toBe(1)
    expect(solve('.#..#\n' + '.....\n' + '.....\n' + '.#..#\n' + '.....')).toBe(1)
    expect(solve('.....\n' + '.....\n' + '.##..\n' + '.##..\n' + '.....')).toBe(1)
    expect(solve('#.###\n' + '.##.#\n' + '##.##\n' + '.#.#.\n' + '.##.#')).toBe(1)
    expect(solve('#..#\n' + '.##.\n' + '.##.\n' + '#..#\n')).toBe(2)
    expect(solve('#...#\n' + '.....\n' + '..#.#\n' + '.....\n' + '#.#.#')).toBe(2)
    expect(solve('#...#..\n' + '.......\n' + '..#...#\n' + '.......\n' + '#...#..\n' + '.......\n' + '..#...#\n')).toBe(
        2
    )
    expect(solve('.##..\n' + '.##.#\n' + '.....\n' + '#.##.\n' + '..##.')).toBe(2)
    expect(solve('#.#.#\n' + '.....\n' + '#.#.#\n' + '.....\n' + '#.#.#')).toBe(5)
    expect(solve('#####\n' + '#####\n' + '#####\n' + '#####\n' + '#####')).toBe(30)
})
