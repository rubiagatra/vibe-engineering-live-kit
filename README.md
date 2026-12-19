# Vibe Engineering Live Kit

[Download the English presentation](Vibe-Engineering-English-Live.pptx) and follow along with Rally, a table tennis scoreboard for practicing test-driven development.

## Run the demo

Open any version's `index.html` directly in a browser. No server or package installation is required.

- Start with [the starter](Rally/starter/) and follow the [numbered checkpoints](Rally/checkpoints/) from a failing test through scoring, locking the board after a win, and undo.
- Try the [challenge](Rally/challenge/) to find a bug in the keyboard controls.
- Compare your fix with the [finished demo](Rally/final/).

## Try the challenge

Read the [scoring rules](Rally/challenge/SPEC.md). Give Ayu an 11–0 win, then press **B**. The score and rally count should stay unchanged. Undo the winning point and check that Ayu serves at 10–0.

Run the checks from the repository root with Node.js 22 or later.

```sh
node Rally/verify.cjs challenge
node Rally/verify.cjs final
```

The challenge starts with one failing test for a late keypress. Edit only [challenge/ui.js](Rally/challenge/ui.js), then rerun the challenge checks and replay the sequence in the browser. The finished demo passes all 15 tests.
