import { askQuestion } from '../../cli/core.js'
import { askYesNo } from '../prompts.js'
import type { InitAnswers, InitCommandOptions } from './types.js'

/**
 * Collects every interactive answer `init` needs before any step runs, so the
 * user is asked all questions first and the steps then run uninterrupted.
 * A flag given on the command line is used as-is and never asked about; the
 * provider is only asked when Git is going to be initialized.
 *
 * @param {InitCommandOptions} options - Parsed CLI flags
 * @returns {Promise<InitAnswers>} The resolved choice for each step
 */
export async function askInitAnswers(options: InitCommandOptions): Promise<InitAnswers> {
    const useNpm = options.npm ?? (await askYesNo('Init NPM? [Y/n]:', 'y'))
    const useGit = options.git ?? (await askYesNo('Init Git repository? [Y/n]:', 'y'))

    if (!useGit) {
        return { useNpm, useGit, gitProvider: undefined }
    }

    const gitProvider = (
        options.gitprovider ??
        (await askQuestion(
            'Select a provider or paste a url to connect your existing repo (cli tools needed) [LOCAL/github/gitlab]:',
            'local',
        ))
    ).trim()

    return { useNpm, useGit, gitProvider }
}
