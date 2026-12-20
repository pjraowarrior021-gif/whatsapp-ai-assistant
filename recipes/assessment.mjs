import {readFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
import {parseTarget, readPull, saveArtifact} from './github.mjs';

const args = process.argv.slice(2);
const publish = args.at(-1) === '--publish';
if (publish) args.pop();
if (args.length !== 3) {
  throw new Error('Usage: node recipes/assessment.mjs OWNER/REPO PR_NUMBER NOTES.md [--publish]');
}

const endpoint = parseTarget(args);
const notes = (await readFile(args[2], 'utf8')).trim();
if (!notes) throw new Error('The notes file is empty. Add what changed and where to focus the review.');

let pull = readPull(endpoint);
for (let retry = 0; pull.state === 'open' && pull.mergeable === null && retry < 3; retry++) {
  await delay(1000);
  pull = readPull(endpoint);
}

const merge = pull.state !== 'open'
  ? (pull.merged ? 'Merged' : 'Closed')
  : pull.mergeable === true
    ? 'No merge conflicts detected'
    : pull.mergeable === false
      ? 'GitHub reports merge conflicts'
      : 'Mergeability not yet available';

await saveArtifact({
  endpoint,
  pull,
  output: 'out/assessment.md',
  body: `# PR Assessment

**Branch state:** ${merge}. ${pull.draft ? 'This PR is a draft.' : ''}

- Base \`${pull.base.sha.slice(0, 7)}\` to head \`${pull.head.sha.slice(0, 7)}\`
- ${pull.changed_files} changed file(s), +${pull.additions} / -${pull.deletions} lines

${notes}
`,
  name: 'Assessment',
  type: 'generic',
  publish,
});
