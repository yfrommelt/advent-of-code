import input from "./input.txt";

if (import.meta.main) {
    console.log(solve(input));
}

export function solve(input: string): number {
    const matches = input.matchAll(/mul\((\d+),(\d+)\)/g);

    let sum = 0;
    for (const match of matches) {
        const [, a, b] = match;
        sum += Number(a) * Number(b);
    }

    return sum;
}