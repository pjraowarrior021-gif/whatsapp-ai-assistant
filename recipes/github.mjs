import {execFileSync} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';

export function parseTarget([repo, number]) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo ?? '') || !/^[1-9]\d*$/.test(number ?? '')) {
    throw new Error('Specify the PR as OWNER/REPO PR_NUMBER.');
  }
  return `repos/${repo}/pulls/${number}`;
}

export function readPull(endpoint) {
  return JSON.parse(execFileSync('gh', ['api', endpoint], {encoding: 'utf8'}));
}

export async function saveArtifact({endpoint, pull, output, body, name, type, publish}) {
  await mkdir(dirname(output), {recursive: true});
  await writeFile(output, body);
  console.log(`Wrote ${output} for ${pull.html_url} at ${pull.head.sha.slice(0, 7)}`);
  if (!publish) return;

  const current = readPull(endpoint);
  if (current.state !== 'open' || current.head.sha !== pull.head.sha || current.base.sha !== pull.base.sha) {
    throw new Error('The PR closed or its base/head changed during generation; regenerate before publishing.');
  }

  execFileSync(
    'gh',
    [
      'api', '--method', 'PUT', `${endpoint}/artifacts/${encodeURIComponent(name)}`,
      '-f', `type=${type}`, '-f', `commit_oid=${pull.head.sha}`, '-F', `body=@${output}`,
    ],
    {stdio: ['ignore', 'ignore', 'inherit']},
  );
  console.log(`Published ${name}. Open the Artifacts tab on ${pull.html_url}.`);
}
