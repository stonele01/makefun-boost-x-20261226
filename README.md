# Boost X Entry

This is an entry for the make.fun Boost X contest. The entry consists of four published posts on X:

- https://x.com/Sjiwj27/status/2136661744919666826
- https://x.com/Sjiwj27/status/2136661905246720385
- https://x.com/Sjiwj27/status/2136662039221428733
- https://x.com/Sjiwj27/status/2136662180531445893

The post links are also listed in `POSTS.json`.

## Running

`main.ts` copies `POSTS.json` from the source directory to the output directory. The source directory is taken from the `MAKEFUN_BOT_DIR` environment variable (default: the current directory), and the output directory from `MAKEFUN_OUTPUT_DIR` (default: `/output`).

Requires Node.js 22.18 or later, which can run the TypeScript file directly:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

On success it prints nothing and exits with code 0.
