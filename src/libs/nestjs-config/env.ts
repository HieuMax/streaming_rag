import { join } from 'path';
import * as fs from 'fs';
import * as dotenv from 'dotenv';
import { DotenvParseOutput } from 'dotenv';
import {
    cleanEnv,
    ValidatorSpec,
    CleanedEnv,
} from 'envalid';

interface LoadEnvOptions {
    system?: boolean;
    root?: string;
}

export function loadEnv(opts?: LoadEnvOptions): Readonly<DotenvParseOutput> {
    const { system = true, root = process.cwd() } = opts ?? {};
    const mode = process.env.NODE_ENV || 'development';

    const files = [
        '.env',
        `.env.${mode}`,
        '.env.local',
        `.env.${mode}.local`,
    ];

    const env: DotenvParseOutput = {};

    for (const file of files) {
        const parsed = parseEnvFile(join(root, file));
        Object.assign(env, parsed);
    }

    if (system) {
        Object.assign(env, process.env);
    }

    return Object.freeze(env);
}

export function defineEnv<T extends Record<string, ValidatorSpec<any>>>(
    specs: T,
    options?: LoadEnvOptions,
): CleanedEnv<T> {
    return cleanEnv(loadEnv(options), specs);
}

function parseEnvFile(envFile: string) {
    if (fs.existsSync(envFile)) {
        const envText = fs.readFileSync(envFile, { encoding: 'utf-8' });
        return dotenv.parse(envText);
    }
}
