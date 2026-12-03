import input from './input.txt'
import { hash } from './shared.ts'

if (import.meta.main) {
    console.log(solve(input))
}

export function solve(input: string): number {
    return input
        .split(',')
        .map(hash)
        .reduce((sum, val) => sum + val, 0)
}
