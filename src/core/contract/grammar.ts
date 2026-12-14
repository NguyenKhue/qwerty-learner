/** What a grammar writing prompt sends to `grammar.check`: the learner's text, the task and the structure to use. */
export type GrammarCheckInput = { topicTitle: string; target: string; task: string; text: string }

/**
 * The AI agent's verdict on a learner's text: whether it is correct, whether it uses the target structure, the
 * corrected text (the same text when it was right), a short Vietnamese explanation and, sometimes, a more natural version.
 */
export type GrammarCheckResult = { correct: boolean; usesTarget: boolean; corrected: string; why: string; better?: string }
