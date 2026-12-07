export function parseInput(input: string): string[] {
    return input.split(/\r?\n/)
}

export function solveBarcode(barcode: string): number {
    for (let size = 1; size <= barcode.length; size++) {
        if (canBePrintedWith(barcode, size)) {
            return size
        }
    }
    return barcode.length
}

function canBePrintedWith(barcode: string, size: number): boolean {
    for (let instruction = 0; instruction < size; instruction++) {
        const colors = new Set<string>()

        for (let position = instruction; position < barcode.length; position += size) {
            if (barcode[position] !== '?') {
                colors.add(barcode[position])
            }
        }

        if (colors.size > 1) {
            return false
        }
    }
    return true
}
