# Working with the transcript vault

Run exhaustive searches against a local checkout. The transcript-report command in the [LinkedIn Learning Extractor](https://github.com/thisis-romar/linkedin-learning-extractor) reads the Markdown course notes and verifies each file against the requested Git revision.

From an extractor checkout with its dependencies installed, a report for both spellings of localhost looks like this:

    npm run --silent dev -- analytics transcripts localhost "local host" \
      --vault /path/to/linkedin-learning-vault --ref HEAD --out /path/to/transcript-report.json

Use the emitted commit SHA for a reproducible rerun. The command writes the whole report to the output path and prints counts and the path. Read individual report rows for the lessons needed in the response. Those rows include a short excerpt, timestamp, and pinned source line.

Keep the report, narration request, and render checkpoint in the workspace. If the workspace disconnects, resume from the existing files when it reconnects. Use commit-pinned GitHub line ranges for individual passages that are still needed.
