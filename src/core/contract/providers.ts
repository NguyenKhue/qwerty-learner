/**
 * The settings of the two providers: the agent that writes and grades with words, and the transcriber that turns a
 * recording into text. They live here so both the server and the browser can name them.
 */

/** The Claude CLI, or any command that takes the prompt on stdin and prints the reply. */
export type AgentConfig = { kind: 'claude-cli'; command: string } | { kind: 'command'; command: string; args: string[] }

/** whisper.cpp, or any command whose arguments hold `{file}` where the audio file path goes. */
export type TranscriberConfig =
  | { kind: 'whisper-cpp'; command: string; model: string; ffmpeg: string }
  | { kind: 'command'; command: string; args: string[] } // args may contain "{file}"

export type ProvidersConfig = { agent: AgentConfig; transcriber: TranscriberConfig }
