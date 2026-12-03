import input from './input.txt'
import { parseMap, solveMaze } from './shared.ts'

if (import.meta.main) {
    console.log(solve(input))
}

export function solve(input: string): number {
    const map = parseMap(input)
    const { steps } = solveMaze(map)
    return steps / 2
}
