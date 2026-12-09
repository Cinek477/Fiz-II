const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const html = read("strona/index.html");
for (const [, target] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (!target.startsWith("#")) {
    const asset = target.split(/[?#]/, 1)[0];
    assert.ok(fs.existsSync(path.resolve(root, "strona", decodeURIComponent(asset))), target);
  }
}
const { lessons, bank, archive } = vm.runInNewContext([
  read("strona/data/lessons.js"), read("strona/data/quiz-data.js"),
  "({ lessons: LESSONS, bank: QUIZ_BANK, archive: QUIZ_ARCHIVE })"
].join("\n"));
assert.equal(lessons.length, 6);
assert.equal(bank.length, 30);
assert.equal(archive.length, 6);
const topics = new Set(lessons.map(lesson => lesson.id));
assert.equal(topics.size, 6);
const magnetism = lessons.find(lesson => lesson.id === "indukcja");
assert.equal(magnetism.examAnswers.length, 5);
magnetism.examAnswers.forEach(([prompt, equation, steps], i) => {
  assert.ok(prompt.startsWith(`${i + 1}. `) && equation && steps.length >= 2, prompt);
});
for (const lesson of lessons) {
  assert.ok(lesson.laws.length >= 4, lesson.title);
  assert.ok(lesson.examples.length >= 2 && lesson.recall.length >= 3, lesson.title);
  assert.equal(bank.filter(question => question[0] === lesson.id).length, 5);
}
for (const [topic, prompt, answer, choices, explanation] of [...bank, ...archive]) {
  assert.ok(topics.has(topic) && prompt && answer && explanation, prompt);
  assert.equal(new Set([answer, ...choices]).size, 4, prompt);
}
const notes = JSON.parse(read("strona/data/notes.json"));
for (const [id, file] of Object.entries({
  k1: "do kolosa1.md", k2: "do kolosa2.md", z1: "zestaw 1.md", z2: "zestaw 2.md", wz: "karta wzorów.md"
})) {
  assert.equal(notes[id], read("materialy/" + file), `${file}: uruchom node scripts/build-notes.js`);
}
execFileSync(process.execPath, [path.join(__dirname, "build-archive.js"), "--check"], { stdio: "inherit" });
console.log("OK: odnośniki, 6 lekcji, 36 pytań, aktualność notatek i strony odpowiedzi");
