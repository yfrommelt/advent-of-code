import { expect, test } from 'bun:test'
import { solve } from './p2.ts'

test('test solve input function', () => {
    expect(
        solve(
            'rro??\n' +
                '?g\n' +
                '?g???\n' +
                '??r?????\n' +
                '??g?\n' +
                '??\n' +
                'yy?v?o\n' +
                '???v\n' +
                'b?g??\n' +
                '?y??v?or\n' +
                '????r?o\n' +
                '??\n' +
                '?????\n' +
                '?r??v?r'
        )
    ).toBe(16)
})
