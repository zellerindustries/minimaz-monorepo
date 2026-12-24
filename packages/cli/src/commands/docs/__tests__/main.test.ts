import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { configFileName, defaultConfig } from '@minimaz/config'
import { KnownError } from '@minimaz/logger'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { docsInit, resolveDocsCommand } from '../main.js'

describe('resolveDocsCommand', () => {
    it('returns "init" for "init"', () => {
        expect(resolveDocsCommand('init')).toBe('init')
    })

    it('returns "build" for "build"', () => {
        expect(resolveDocsCommand('build')).toBe('build')
    })

    it('throws for an unrecognized subcommand', () => {
        expect(() => resolveDocsCommand('publish')).toThrow('Usage: minimaz docs <init|build>')
        expect(() => resolveDocsCommand('publish')).toThrow(KnownError)
    })

    it('throws when no subcommand is given', () => {
        expect(() => resolveDocsCommand(undefined)).toThrow('Usage: minimaz docs <init|build>')
    })
})

describe('docsInit', () => {
    let dir: string

    beforeEach(async () => {
        dir = await mkdtemp(path.join(tmpdir(), 'cli-docs-init-'))
    })

    afterEach(async () => {
        await rm(dir, { recursive: true, force: true })
    })

    it('writes the default docs config when none exists', async () => {
        await docsInit(dir)
        const written = await readFile(path.join(dir, configFileName), 'utf8')
        expect(JSON.parse(written)).toEqual(defaultConfig)
    })

    it('adds the docs section to a config without one, keeping the rest', async () => {
        await writeFile(path.join(dir, configFileName), '{"output":{"dir":"public"}}')
        await docsInit(dir)
        const written = await readFile(path.join(dir, configFileName), 'utf8')
        expect(JSON.parse(written)).toEqual({ output: { dir: 'public' }, ...defaultConfig })
    })

    it('leaves a config that already has a docs section untouched', async () => {
        const original = '{"docs":{"input":{"dir":"notes"}}}'
        await writeFile(path.join(dir, configFileName), original)
        await docsInit(dir)
        expect(await readFile(path.join(dir, configFileName), 'utf8')).toBe(original)
    })

    it.each(['{ broken', '[]', 'null'])('rejects %s without rewriting it', async (original) => {
        await writeFile(path.join(dir, configFileName), original)
        await expect(docsInit(dir)).rejects.toThrow(KnownError)
        expect(await readFile(path.join(dir, configFileName), 'utf8')).toBe(original)
    })
})
