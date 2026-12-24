import path from 'node:path'
import { configFileName, defaultConfig } from '@minimaz/config'
import { outputFile, pathExists, readJsonFile } from '@minimaz/core'
import { KnownError, log } from '@minimaz/logger'
import { buildDocs } from './core.js'

export { buildDocs }

/**
 * Reads an existing config file as a plain object.
 *
 * @throws {KnownError} If the file can't be read, isn't valid JSON or isn't an object
 */
async function readExistingConfig(configPath: string): Promise<object> {
    let parsed: unknown
    try {
        parsed = await readJsonFile(configPath)
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error)
        throw new KnownError(message)
    }
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        throw new KnownError(`${configFileName} must contain a JSON object.`)
    }
    return parsed
}

/** Writes `config` as the project's formatted `minimaz.config.json`. */
async function writeConfig(configPath: string, config: object): Promise<void> {
    await outputFile(configPath, `${JSON.stringify(config, null, 2)}\n`)
}

/**
 * Creates `minimaz.config.json` for the `docs` command, or adds the `docs` section to an existing
 * one that lacks it. A config that already has a `docs` section is left untouched.
 *
 * @param {string} cwd - Directory holding the config file
 * @returns {Promise<void>} Resolves once the config has a `docs` section
 * @throws {KnownError} If an existing config isn't a readable JSON object
 */
export async function docsInit(cwd: string): Promise<void> {
    const configPath = path.join(cwd, configFileName)
    if (!(await pathExists(configPath))) {
        await writeConfig(configPath, defaultConfig)
        log.success(`Created ${configFileName}.`)
        return
    }

    const existing = await readExistingConfig(configPath)
    if ('docs' in existing) {
        log.info(`${configFileName} already has a docs section, leaving it untouched.`)
        return
    }
    await writeConfig(configPath, { ...existing, ...defaultConfig })
    log.success(`Added the docs section to ${configFileName}.`)
}

/**
 * Resolves the `docs` command's subcommand from the parsed positional arg.
 *
 * @param {unknown} subArg - `args._[1]` from `parseArgs`
 * @returns {'init' | 'build'}
 * @throws {KnownError} If `subArg` isn't "init" or "build"
 */
export function resolveDocsCommand(subArg: unknown): 'init' | 'build' {
    if (subArg === 'init' || subArg === 'build') {
        return subArg
    }
    throw new KnownError('Usage: minimaz docs <init|build>')
}
