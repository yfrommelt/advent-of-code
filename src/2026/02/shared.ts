export function parseInput(input: string): string[] {
    return input.split('')
}

const waypoints: string[] = ['r', 'o', 'y', 'g', 'b', 'v']

export const distance = (a: string, b: string): number => {
    if (!a) {
        a = 'r'
    }

    const aIdx = waypoints.indexOf(a)
    const bIdx = waypoints.indexOf(b)

    let distance = bIdx - aIdx
    if (aIdx === bIdx) {
        distance = waypoints.length
    }
    if (bIdx < aIdx) {
        distance = waypoints.length + (bIdx - aIdx)
    }

    return distance
}
