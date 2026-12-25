# EMT Field Notes

A study app for the NREMT EMT exam: notes for 36 units, practice quizzes and exams, a drug table and a study calendar.

It is plain HTML, CSS and JavaScript with no build step. Any static host works, including GitHub Pages.

To run it on your computer:

    python3 -m http.server 8000

Then open http://localhost:8000.

- `content/units.js`: list of units and exam areas
- `content/notes/` and `content/questions/`: one file per unit
- `content/plan.js`: calendar tasks and the exam deadline
- `content/drugs.js`: drug table
- `tools/image-sizes.py`: run it after adding or changing a picture

Scores are saved in the browser. Use Export and Import on the Practice page to move them.

This is a study aid, not medical direction. Follow your local protocols.
