# How to post

Every post is a Markdown file. When you push it to GitHub, Netlify rebuilds the site in about a minute.

## Add a weekly log (every Sunday)

1. Copy `templates/log-template.md` into `src/content/log/` and name it `week-01.md`, `week-02.md` and so on.
2. Change the `title`, `date`, `week` and `summary` at the top, then fill in the sections.
3. Commit and push. The log appears at `/log/week-01/` and on the home page.

## Add a topic note

1. Copy `templates/note-template.md` into `src/content/notes/` and name it after the topic, for example `linear-regression.md`.
2. Change the details at the top. `track` must be one of: ML, Statistics, Time series, Deep learning, LLMs, OR, SQL, DSA, MLOps.
3. Commit and push. The note appears at `/notes/linear-regression/`.

## Update the progress numbers

Open `src/data/progress.json` and change the `done` numbers and the `updated` date.

To add a monthly self-test result, add a line inside `selfTests`, for example:

```json
"selfTests": [
  { "date": "28 Dec 2026", "score": "2/2 coding, 7/10 MCQ, 3/3 SQL", "note": "Ran out of time on DP" }
]
```

## Update a project

Edit its file in `src/content/projects/`. Change `status` to `In progress` or `Live`, and add `repo:` and `demo:` links when you have them.

## Where the rest goes

- `dsa/`: your DSA solutions, one file per problem.
- `notebooks/`: the from-scratch and library notebooks that your notes link to.

## See the site on your own laptop (optional)

```bash
npm install
npm run dev
```

Then open http://localhost:4321.
