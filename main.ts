import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const source = process.env.MAKEFUN_BOT_DIR || '.';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(output, { recursive: true });
copyFileSync(join(source, 'POSTS.json'), join(output, 'POSTS.json'));
