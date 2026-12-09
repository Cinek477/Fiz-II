// Generuje stronę odpowiedzi z danych kursu. Działa bez bibliotek zewnętrznych.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..", "strona");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const { archive, magnetism } = vm.runInNewContext([
  read("data/lessons.js"), read("data/quiz-data.js"),
  '({ archive: QUIZ_ARCHIVE, magnetism: LESSONS.find(lesson => lesson.id === "indukcja").examAnswers })'
].join("\n"));

const escape = text => text.replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const physics = text => escape(text).replace(/([A-Za-zℓ])⃗|_([a-zA-Z0-9]+)/g, (_, vector, sub) =>
  vector ? `<span class="physics-vector">${vector}<span aria-hidden="true">→</span></span>` : `<sub>${sub}</sub>`);
function answer(question, formula, body) {
  return `        <details open>
          <summary>${physics(question)}</summary>
          <p class="lesson-equation">${physics(formula)}</p>
          ${body}
        </details>`;
}
const testAnswers = archive.map(([, question, formula, , solution], i) =>
  answer(`${i + 1}. ${question}`, formula, `<p>${physics(solution)}</p>`)).join("\n");
const magnetismAnswers = magnetism.map(([question, formula, steps]) =>
  answer(question, formula, `<ol>${steps.map(step => `<li>${physics(step)}</li>`).join("")}</ol>`)).join("\n");

const output = `<!doctype html>
<!-- Wygenerowano przez scripts/build-archive.js. -->
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Odpowiedzi do kolosa 2 — rok 23/24</title>
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/study.css">
</head>
<body>
  <header class="top pad">
    <div class="top-in">
      <a class="brand" href="index.html#nauka">Fizyka II</a>
      <nav aria-label="Nawigacja"><a class="tab" href="index.html#nauka">Wróć do nauki</a></nav>
    </div>
  </header>
  <main class="pad">
    <article class="lesson">
      <header>
        <h1 class="page-title">Odpowiedzi do kolosa 2 — rok 23/24</h1>
        <p class="lesson-lead">Archiwalny test i dodatkowe pytania z magnetyzmu. Odpowiedzi są od razu widoczne; kliknij pytanie, aby je zwinąć.</p>
        <p><a href="#test">Test 23/24</a> · <a href="#magnetyzm">Pytania z magnetyzmu</a></p>
      </header>
      <section class="lesson-block" id="test">
        <h2>Test 23/24: sześć pytań</h2>
${testAnswers}
      </section>
      <section class="lesson-block" id="magnetyzm">
        <h2>Magnetyzm: pięć pytań otwartych</h2>
${magnetismAnswers}
      </section>
    </article>
  </main>
</body>
</html>
`;
const file = path.join(root, "odpowiedzi-kolos2.html");
if (process.argv.includes("--check")) {
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n") !== output) {
    console.error("Zaktualizuj stronę odpowiedzi: node scripts/build-archive.js");
    process.exitCode = 1;
  }
} else {
  fs.writeFileSync(file, output);
  console.log("odpowiedzi-kolos2.html gotowy");
}
