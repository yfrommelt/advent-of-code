import input from './input.txt'
import { parseInput } from './shared.ts'

if (import.meta.main) {
    console.log(solve(input))
}

export function solve(input: string): number {
    const lines = parseInput(input)

    let result = 0

    lines.forEach((line, x) => {
        line.split('').forEach((char, y) => {
            if (char === '#') {
                result += countSquare(x, y, lines)
            }
        })
    })

    return result
}

function countSquare(x: number, y: number, lines: string[]): number {
    const h = lines.length
    const w = lines[0].length

    const sizeMax = Math.max(h, w)

    let count = 0
    for (let s = 1; s < sizeMax; s++) {
        for (let r = 0; r < sizeMax; r++) {
            const topRight = lines[x + r]?.[y + s]
            const bottomRight = lines[x + s + r]?.[y + s - r]
            const bottomLeft = lines[x + s]?.[y - r]
            if (topRight === '#' && bottomRight === '#' && bottomLeft === '#') {
                count++
            }
        }
    }

    return count
}
