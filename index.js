// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const github = require('@actions/github');

async function run() {
    try {
        const token = core.getInput('token');
        const xsMax = parseInt(core.getInput('xs_max_lines')) || 10;
        const sMax = parseInt(core.getInput('s_max_lines')) || 100;
        const mMax = parseInt(core.getInput('m_max_lines')) || 500;
        const lMax = parseInt(core.getInput('l_max_lines')) || 1000;

        const octokit = github.getOctokit(token);
        const { owner, repo, number } = github.context.issue;

        if (!number) {
            console.log('Not a PR. Skipping.');
            return;
        }

        const { data: pullRequest } = await octokit.rest.pulls.get({
            owner,
            repo,
            pull_number: number
        });

        const linesChanged = pullRequest.additions + pullRequest.deletions;
        console.log(`Total lines changed: ${linesChanged}`);

        let label = 'size/XL';
        if (linesChanged <= xsMax) label = 'size/XS';
        else if (linesChanged <= sMax) label = 'size/S';
        else if (linesChanged <= mMax) label = 'size/M';
        else if (linesChanged <= lMax) label = 'size/L';

        // Remove existing size labels first?
        // For simplicity, we just add the new one.
        // In a real app we might want to check existing labels and remove old size labels.

        console.log(`Applying label: ${label}`);

        await octokit.rest.issues.addLabels({
            owner,
            repo,
            issue_number: number,
            labels: [label]
        });

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
