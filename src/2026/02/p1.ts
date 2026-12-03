import input from './input.txt'
import { distance, parseInput } from './shared.ts'

if (import.meta.main) {
    console.log(solve(input))
}

export function solve(input: string): number {
    const waypoints = parseInput(input)

    let result = 0
    waypoints.forEach((waypoint, i) => {
        result += distance(waypoints[i - 1], waypoint)
    })

    return result
}
