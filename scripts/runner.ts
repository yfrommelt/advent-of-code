import { cpSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

export type Target = { year: number; day: number; part: 1 | 2 | undefined };

const FIRST_YEAR = 2015;
const root = join(import.meta.dir, "..");

export function resolveTarget(args: string[], now: Date = new Date()): Target {
    const numbers = args.map((arg) => {
        if (!/^\d+$/.test(arg)) {
            throw new Error(`argument invalide : "${arg}"`);
        }
        return Number(arg);
    });

    let year = now.getFullYear();
    if (numbers.length > 0 && numbers[0] >= FIRST_YEAR) {
        year = numbers.shift()!;
    }

    if (numbers.length > 2) {
        throw new Error("trop d'arguments (usage : [année] [jour] [partie])");
    }

    const [rawDay, rawPart] = numbers;

    let day = rawDay;
    if (day === undefined) {
        const isAdventTime = now.getMonth() === 11 && now.getDate() <= 25;
        if (!isAdventTime) {
            throw new Error("on n'est pas entre le 1er et le 25 décembre, précise le jour");
        }
        day = now.getDate();
    }
    if (day < 1 || day > 25) {
        throw new Error(`jour invalide : ${day} (attendu entre 1 et 25)`);
    }

    if (rawPart !== undefined && rawPart !== 1 && rawPart !== 2) {
        throw new Error(`partie invalide : ${rawPart} (attendu 1 ou 2)`);
    }

    return { year, day, part: rawPart };
}

function dayDir({ year, day }: Target): string {
    return join(root, "src", String(year), String(day).padStart(2, "0"));
}

function assertExists(path: string): void {
    if (!existsSync(path)) {
        throw new Error(`${relative(root, path)} introuvable`);
    }
}

async function exec(cmd: string[]): Promise<number> {
    const proc = Bun.spawn(cmd, { cwd: root, stdio: ["inherit", "inherit", "inherit"] });
    return proc.exited;
}

async function solve(target: Target): Promise<number> {
    const dir = dayDir(target);
    assertExists(dir);

    const files = target.part
        ? [join(dir, `p${target.part}.ts`)]
        : [join(dir, "p1.ts"), join(dir, "p2.ts")].filter(existsSync);
    files.forEach(assertExists);
    if (files.length === 0) {
        throw new Error(`aucune partie trouvée dans ${relative(root, dir)}`);
    }

    for (const file of files) {
        if (files.length > 1) {
            console.log(`── ${relative(root, file)} ──`);
        }
        const code = await exec(["bun", "run", file]);
        if (code !== 0) {
            return code;
        }
    }
    return 0;
}

async function check(target: Target): Promise<number> {
    const dir = dayDir(target);
    assertExists(dir);

    if (!target.part) {
        return exec(["bun", "test", `./${relative(root, dir)}`]);
    }
    const file = join(dir, `p${target.part}.test.ts`);
    assertExists(file);
    return exec(["bun", "test", `./${relative(root, file)}`]);
}

async function create(target: Target): Promise<number> {
    if (target.part) {
        throw new Error("new ne prend pas de partie (usage : [année] [jour])");
    }
    const dir = dayDir(target);
    if (existsSync(dir)) {
        throw new Error(`${relative(root, dir)} existe déjà`);
    }
    cpSync(join(root, "template"), dir, { recursive: true });
    console.log(`${relative(root, dir)} créé`);
    return 0;
}

if (import.meta.main) {
    const [command, ...args] = Bun.argv.slice(2);
    const commands: Record<string, (target: Target) => Promise<number>> = { solve, check, new: create };

    try {
        const run = commands[command];
        if (!run) {
            throw new Error(`commande inconnue : "${command}" (attendu solve, check ou new)`);
        }
        process.exit(await run(resolveTarget(args)));
    } catch (error) {
        console.error((error as Error).message);
        process.exit(1);
    }
}
