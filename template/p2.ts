import input from './input.txt'
import { parseInput } from './shared.ts'

if (import.meta.main) {
    console.log(solve(input))
}

export function solve(input: string): number {
    const lines = parseInput(input)

    return 0
}
