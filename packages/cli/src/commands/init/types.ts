/** CLI options for the `init` command. */
export interface InitCommandOptions {
    template: string
    npm?: boolean
    git?: boolean
    gitprovider?: string
}

/** Every choice `init` needs, resolved before the first step runs. */
export interface InitAnswers {
    useNpm: boolean
    useGit: boolean
    /** "local" | "github" | "gitlab" | a remote URL; `undefined` when Git is skipped. */
    gitProvider: string | undefined
}
