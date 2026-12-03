import input from './input.txt'
import { resultIfValid } from './shared.ts'

if (import.meta.main) {
    console.log(solve(input))
}

export function solve(input: string): number {
    return input
        .split(/\r?\n/)
        .map(resultIfValid)
        .reduce((sum, val) => sum + val, 0)
}
