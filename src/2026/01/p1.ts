import input from './input.txt'
import { parseInput } from './shared.ts'

if (import.meta.main) {
    console.log(solve(input))
}

export function solve(input: string): number {
    const lines = parseInput(input)

    const ids = new Map<string, number>()
    lines.forEach((line) => {
        ids.set(line, (ids.get(line) ?? 0) + 1)
    })

    const idsSorted = Array.from(ids).sort((a, b) => b[1] - a[1])
    const idsTop = idsSorted.slice(0, 3).map((a) => Number(a[0]))

    return idsTop[0] * idsTop[1] * idsTop[2]
}
