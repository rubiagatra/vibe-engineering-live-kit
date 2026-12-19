# Rally
Open index.html directly in a browser and reload after changes. No build step.
Run node --test rules.test.js. Keep existing tests. Use synthetic inputs only.
Node and the browser share rules.js. Keep both exports working.
The UI expects read(points) to return {a,b,winner,server}. The winner and server are A, B or null.
award(points,player) returns a rally history. Never mutate a caller's array.
If locked is true the UI disables point buttons after a win. Keyboard input still calls award.
If undo(points) is exported, the UI enables Undo point and expects a new history.
No dependencies, network, external accounts or deployments are needed for this exercise.

## Review guidelines
When editing scoring, test a correction after a win. Check both the new server and the ability to score again. A styling-only change needs no scoring rewrite.
