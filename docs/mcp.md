# The MCP server: let an AI agent work on your data

`server/mcp/` is an [MCP](https://modelcontextprotocol.io) server. An AI agent that speaks MCP (Claude Code, Claude Desktop,
Cursor, Codex…) gets 37 tools to read and edit what the web app keeps: dictionaries and your own sets, flashcards, typing
history and mistakes, and dictation videos. You can ask things like "add these 10 words to My Vocabulary with examples", "which
words did I get wrong most this week?" or "fix the subtitles of this song".

It is a small program the agent starts on your computer and talks to over stdin/stdout. It does not keep any data itself: it
calls the **data server** of the app (the stable copy or the dev one) and reads the built-in dictionaries from this repo.

```
agent ──stdio──▶ MCP server (server/mcp/cli.ts) ──HTTP──▶ data server (4173 stable / 5180 dev) ──▶ qwerty.db
                         └── reads public/dicts/ and public/dictation-videos.json in this repo
```

## Before you start

1. **Install the repo**: `yarn install` in this folder (the server runs with `vite-node` from `node_modules`).
2. **Run a data server.** The stable copy listens on <http://127.0.0.1:4173> (see [stable-deploy.md](stable-deploy.md));
   `yarn dev:full` starts the dev one on <http://127.0.0.1:5180>. Check it answers:

   ```bash
   curl http://127.0.0.1:4173/api/health
   ```

## Settings

| Variable           | Default                 | What it is                                                                                    |
| ------------------ | ----------------------- | --------------------------------------------------------------------------------------------- |
| `QWERTY_URL`       | `http://127.0.0.1:4173` | The data server to work on: `4173` is your real data (stable), `5180` the dev data            |
| `QWERTY_REPO`      | the folder it runs in   | This repo, for the built-in dictionaries and suggested videos. Set it when started elsewhere. |
| `QWERTY_API_TOKEN` | unset                   | The access token, when the data server was started with one (see [deploy.md](deploy.md)).     |

### The access token

A data server that serves the page from another origin, or listens beyond loopback, needs an access token
([deploy.md](deploy.md)). Give the MCP server the same token in `QWERTY_API_TOKEN`: every call then carries it as a bearer token.
Without it the data server answers `401`, and the MCP server reports that `QWERTY_API_TOKEN` is missing instead of calling it a
network problem.

## Connect an agent

### Claude Code, in this folder

Nothing to do: [`.mcp.json`](../.mcp.json) declares the server, and Claude Code offers to enable it the first time you open this
folder. It works on the stable data. To work on the dev data, change `QWERTY_URL` in `.mcp.json` to `http://127.0.0.1:5180` (and
don't commit that change).

### Claude Code, from any folder

Add it once for your user, with absolute paths (replace `/path/to/qwerty-learner`):

```bash
claude mcp add qwerty-learner --scope user -e QWERTY_URL=http://127.0.0.1:4173 -e QWERTY_REPO=/path/to/qwerty-learner -- /path/to/qwerty-learner/node_modules/.bin/vite-node -c /path/to/qwerty-learner/vitest.config.ts /path/to/qwerty-learner/server/mcp/cli.ts
```

Check it with `claude mcp list`.

### Claude Desktop and other apps

Apps started from the Dock do not get your shell's `PATH`, so they cannot find `node` through `vite-node`'s first line. Give the
full path of `node` (`which node`) as the command and start `vite-node` with it. For Claude Desktop, add this to
`~/Library/Application Support/Claude/claude_desktop_config.json` (Settings → Developer → Edit Config), then quit and reopen it:

```json
{
  "mcpServers": {
    "qwerty-learner": {
      "command": "/Users/you/.nvm/versions/node/v22.23.5/bin/node",
      "args": [
        "/path/to/qwerty-learner/node_modules/vite-node/vite-node.mjs",
        "-c",
        "/path/to/qwerty-learner/vitest.config.ts",
        "/path/to/qwerty-learner/server/mcp/cli.ts"
      ],
      "env": {
        "QWERTY_URL": "http://127.0.0.1:4173",
        "QWERTY_REPO": "/path/to/qwerty-learner"
      }
    }
  }
}
```

Other clients (Cursor, Codex, …) take the same command, arguments and environment in their own MCP settings.

### Try it by hand

The server prints one line on stderr when it starts, then waits for JSON-RPC messages on stdin:

```bash
printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"test","version":"1"}}}' '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"typing_stats","arguments":{}}}' | node_modules/.bin/vite-node -c vitest.config.ts server/mcp/cli.ts
```

stderr shows `qwerty-learner MCP server: data server http://127.0.0.1:4173, repo …, 37 tools`; stdout shows the two answers.

## The tools

Every `dict` argument takes a built-in id (`cet4`), a set id (`custom:<id>`) or an exact name; `list_dictionaries` shows them.
Arguments in _italics_ are optional.

### Dictionaries and sets

| Tool                     | Arguments                      | What it does                                                                          |
| ------------------------ | ------------------------------ | ------------------------------------------------------------------------------------- |
| `list_dictionaries`      | _query, category, kind, limit_ | The built-in dictionaries and your own sets, with word and chapter counts             |
| `get_dictionary_words`   | dict, _chapter, offset, limit_ | The words of a dictionary: name, meanings, phonetics (a chapter is 20 words)          |
| `search_words`           | query, _dict, limit_           | Finds a word in every dictionary and set, or in one                                   |
| `get_word`               | dict, word                     | One word in full: meanings, phonetics, the long detail and the examples               |
| `update_word`            | dict, word, patch              | Changes a word: name, meanings, phonetics, notation, detail, examples                 |
| `add_words`              | dict, words, _position, after_ | Adds words (existing names are skipped); by default right after the last studied word |
| `remove_words`           | dict, names                    | Removes words by name; their study history is kept                                    |
| `create_set`             | name, _description, words_     | Creates a set of your own, shown under My Sets                                        |
| `update_set_info`        | dict, _name, description_      | Renames a set of your own or changes its description                                  |
| `delete_set`             | dict                           | Deletes a set of your own with its schedule and history. **Cannot be undone.**        |
| `copy_dictionary_to_set` | dict, _name_                   | Copies a built-in dictionary into a set of your own to edit                           |

### Studying

| Tool                      | Arguments             | What it does                                                                  |
| ------------------------- | --------------------- | ----------------------------------------------------------------------------- |
| `flashcard_overview`      | dict                  | New, learning, review and due cards, and the next 10 to come due              |
| `get_flashcards`          | dict, _filter, limit_ | Each studied word with its state, next due time, interval and history         |
| `grade_flashcard`         | dict, word, grade     | Records again / hard / good / easy, as the Flashcards screen does             |
| `hard_words`              | dict, _since_         | Words answered "again" or "hard" since a date (default 7 days ago)            |
| `typing_stats`            |                       | Chapters finished, words typed, mistakes, first word typed                    |
| `typing_history`          | from, _to, detail_    | Typing practice per day between two dates (`YYYY-MM-DD`)                      |
| `chapter_results`         | dict, _chapter_       | Time, accuracy and speed of the finished chapters                             |
| `mistake_words`           | _dict, limit_         | The words typed wrong most often                                              |
| `mistake_review_progress` | dict                  | The unfinished mistake review of a dictionary, if any                         |
| `forget_word_history`     | dict, word            | Deletes the typing records of one word (flashcards are kept)                  |
| `activity`                | _days_                | Flashcard answers and typing minutes per day (default 30 days)                |
| `backup_data`             | path                  | Saves all your data to a `.json.gz` file, the same as Settings → Data exports |

### Dictation

| Tool                     | Arguments                            | What it does                                                                       |
| ------------------------ | ------------------------------------ | ---------------------------------------------------------------------------------- |
| `list_videos`            |                                      | The prepared videos with their progress, most recent first                         |
| `get_video`              | videoId, _text_                      | All sentences: index, times, English and Vietnamese (`text: false` for times only) |
| `prepare_video`          | videoId, _refetch_                   | Prepares a video from YouTube in the background (`refetch` undoes every edit)      |
| `video_status`           | videoId                              | Idle, running, ready or error                                                      |
| `edit_sentence`          | videoId, index, _en, vi, start, end_ | Changes one sentence's text or times                                               |
| `merge_sentences`        | videoId, index                       | Merges a sentence with the next one                                                |
| `split_sentence`         | videoId, index, atWord               | Splits a sentence before a word                                                    |
| `delete_sentence`        | videoId, index                       | Deletes a sentence                                                                 |
| `retranslate_video`      | videoId                              | Translates again every sentence that has no Vietnamese                             |
| `import_lyrics_file`     | videoId, path                        | Replaces the sentences with the lines of a lyrics file, timed against the old ones |
| `list_suggested_videos`  |                                      | The videos suggested on the Dictation page                                         |
| `add_suggested_video`    | id, title, channel, category         | Adds a suggestion                                                                  |
| `remove_suggested_video` | id                                   | Removes a suggestion                                                               |

### Anything else

`call_procedure` (name, _args_) calls any procedure of the data server with its positional arguments. The procedures are listed
in [`src/core/contract/index.ts`](../src/core/contract/index.ts).

## Good to know

- **It changes your real data.** With the default `QWERTY_URL` the agent works on the stable copy. Ask it to run `backup_data`
  before bulk edits or deletes, or point it at the dev data while trying things out.
- **Built-in dictionaries are files of this repo** (`public/dicts/`). An edit shows at once in the dev app, and in the stable app
  after `yarn stable:update`. Your own sets change at once everywhere.
- **Sentence numbers move.** After `merge_sentences`, `split_sentence`, `delete_sentence` or `import_lyrics_file`, read
  `get_video` again before the next edit by index.
- **Song lyrics stay out of the agent.** `import_lyrics_file` reads the file inside the MCP server and sends it to the data
  server; the agent only gets back each line's times and how well it matched, never the text. To fix a song, save the correct
  lyrics in a text file (an `.lrc` works too), ask the agent to import it, then fix the poorly matched lines by number.
- **Browser settings are out of reach**: dark mode, the set you picked, sounds and the other screen settings live in the
  browser, not on the data server.

## When something is wrong

| What you see                                                        | Why, and what to do                                                                              |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `The data server at http://127.0.0.1:4173 is not reachable`         | The data server is not running: start the stable copy or `yarn dev:full`, or fix `QWERTY_URL`.   |
| The agent does not list the server, or it fails at once             | The paths are wrong, or the app cannot find `node`: use absolute paths and the full `node` path. |
| Built-in dictionaries are missing or a suggested video is not found | `QWERTY_REPO` does not point at this repo.                                                       |
| Edits to a built-in dictionary don't show in the stable app         | Run `yarn stable:update`.                                                                        |
| `The CJS build of Vite's Node API is deprecated` on stderr          | A harmless warning from `vite-node`.                                                             |

## Working on the server

| File                     | What it holds                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `server/mcp/cli.ts`      | The entry: reads `QWERTY_URL` and `QWERTY_REPO`, builds the tools, serves stdio                              |
| `server/mcp/protocol.ts` | MCP over JSON-RPC: `initialize`, `ping`, `tools/list`, `tools/call` (protocol 2025-06-18 back to 2024-11-05) |
| `server/mcp/tools.ts`    | The dictation tools, `call_procedure` and the instructions sent to the agent                                 |
| `server/mcp/library.ts`  | Dictionaries, sets and suggested videos                                                                      |
| `server/mcp/study.ts`    | Flashcards, typing history, activity and backups                                                             |
| `server/mcp/args.ts`     | Input schemas and argument checks                                                                            |

Each tool is a `{ name, description, inputSchema, run }` object; add one to the list of its group and cover it in the group's
`*.test.ts`, which run against fakes (`fakes.ts`) with `yarn test`. Like the rest of the server, it may import only `src/core`
from `src/` ([architecture.md](architecture.md)).
