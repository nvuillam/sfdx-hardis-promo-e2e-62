# Promotion integration to uat (2026-12-28-0209)

Promotion branch `promotion/integration/uat/2026-12-28-0209` carrying 1 User Story approved in `integration`, cherry-picked for `uat`.

> ⚠️ **Conflicts to solve before merging.** 1 User Story was committed with git conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) left in the files listed below. Solve them on this branch, by hand or with a coding agent, and push: the validation job fails until they are gone.

```yaml
promotionPullRequests: [15]
```

## Carried Pull Requests

| Pull Request | Title | Author | Source branch | Commit |
|---|---|---|---|---|
| [#15](https://github.com/nvuillam/sfdx-hardis-promo-e2e-62/pull/15) | E2E-402 conflict two | nvuillam | `feature/E2E-402-conflict-two` | `8cdf45d` |

Tickets: E2E-402

## Committed with conflict markers

- E2E-402 conflict two (#15)
  - `NOTES.md`
  - `force-app/main/default/labels/CustomLabels.labels-meta.xml`

<details>
<summary>Prompt for a coding agent (Claude Code, Codex, Copilot...) to solve the conflicts</summary>

````markdown
You are working in a Salesforce DX git repository managed with sfdx-hardis. Check out the branch `promotion/integration/uat/2026-12-28-0209` (`git fetch origin && git checkout promotion/integration/uat/2026-12-28-0209`).

This branch is a promotion branch: it was created from `origin/uat` and carries User Stories cherry-picked from `integration` (`git cherry-pick -x`), so that only approved stories reach `uat`. Some cherry-picks conflicted and were committed anyway with their git conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) left in the files. Your job is to solve those conflicts.

## Stories committed with conflict markers

- Pull Request #15: E2E-402 conflict two (https://github.com/nvuillam/sfdx-hardis-promo-e2e-62/pull/15). Origin commit in `integration`: `8cdf45df1daccae977091569f9558199231bf424` (run `git show 8cdf45d` to read the intended change).
  - `NOTES.md`
  - `force-app/main/default/labels/CustomLabels.labels-meta.xml`

## Files to fix

- `NOTES.md`
- `force-app/main/default/labels/CustomLabels.labels-meta.xml`

## Rules

1. In each file, the `<<<<<<< HEAD` side is the current content of `uat` (plus the stories already applied on this branch), the `>>>>>>>` side is the change of the story being promoted. Keep the intent of the story while preserving everything else that exists in `uat`. A conflict usually means the story depends on another story that is not part of this promotion: in that case, bring in only the minimum the promoted story needs, never the whole other story.
2. Salesforce metadata files are XML: the result must be well-formed, keep one entry per API name (no duplicated `<fullName>`, `<labels>`, `<fields>`, `<members>`...), keep the existing element order and indentation, and keep the XML declaration and namespace untouched. For `package.xml` and `destructiveChanges.xml`, merge the `<members>` lists and sort them.
3. Do not touch files that have no conflict markers, and do not reformat the files you fix beyond the conflicting lines.
4. When no marker is left (`git grep -n "^<<<<<<< \|^=======$\|^>>>>>>> " -- .` returns nothing), run `git diff --check` and make sure every fixed XML file still parses.
5. Commit with a message that says how each conflict was solved, then push the branch (`git push`). The reviewer must be able to understand every decision without opening the diff, so the message body carries the explanations:

```
fix: solve cherry-pick conflicts of promotion/integration/uat/2026-12-28-0209

<path/of/the/file> (#<Pull Request number>): <what the target side had, what the story added, what you kept and why>
<path/of/another/file> (#<Pull Request number>): ...
```

   One line per conflicting file, in the order of the "Files to fix" list, each naming the story it belongs to. Say in the line when you left out a part of the story, when you had to bring in a piece of a story that is not promoted, and when you kept both sides. Never write "solved conflicts" or "merged both versions" without saying what was kept.
6. Do not merge the Pull Request: its validation job checks the deployment once your fix is pushed, and a human reviews it.

Report the files you changed and, for each conflict, the choice you made in one sentence.
````

</details>

_Created with `sf hardis:project:promotion:create`. Do not squash this Pull Request when merging it._
