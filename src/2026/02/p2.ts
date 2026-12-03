import input from './input.txt'
import { distance, parseInput } from './shared.ts'

if (import.meta.main) {
    console.log(solve(input))
}

export function solve(input: string): number {
    const waypoints = parseInput(input)

    const colors = new Map<string, number>()
    waypoints.forEach((waypoint) => {
        colors.set(waypoint, (colors.get(waypoint) ?? 0) + 1)
    })

    let position = 'r'
    let result = 0
    for (let i = 0; i < waypoints.length; i++) {
        const target = getFarthestColor(position, colors)
        position = target.color
        result += target.distance
        colors.set(target.color, colors.get(target.color)! - 1)
    }

    return result
}

function getFarthestColor(waypoint: string, colors: Map<string, number>) {
    const result = {
        color: '',
        distance: 0,
    }

    colors.entries().forEach(([color, remaining]) => {
        if (remaining === 0) return

        const d = distance(waypoint, color)
        if (d > result.distance) {
            result.distance = d
            result.color = color
        }
    })

    return result
}
