import * as fs from 'fs';
import * as path from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const entryFilePath = path.join(outputDir, 'entry.txt');

// Ensure output directory exists
fs.mkdirSync(outputDir, { recursive: true });

// Write the excuse line
const excuse = "The red build is a midnight snack—my regex devoured the tests, but the logs are a five-star review.";
fs.writeFileSync(entryFilePath, excuse, { encoding: 'utf8' });