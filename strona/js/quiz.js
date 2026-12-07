/* ---------- Próbne kolokwium ---------- */
const initQuiz = (() => {
  let initialized = false;
  const shuffled = values => {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };

  return function init() {
    if (initialized) return;
    initialized = true;
    const el = key => document.getElementById("quiz-" + key);
    const create = (tag, text, cls) => {
      const node = document.createElement(tag);
      if (text) node.append(physicsText(text));
      if (cls) node.className = cls;
      return node;
    };
    const names = new Map(LESSONS.map(({id, title}) => [id, title]));
    const banks = new Map(LESSONS.map(({id}) => [id, QUIZ_BANK.filter(q => q[0] === id)]));
    const formats = document.querySelectorAll('input[name="quiz-format"]');
    let active = [], index = 0, mode, format;
    el("topic").append(...LESSONS.map(({id, title}) => new Option(title, id)));

    function show(stage) {
      for (const id of ["setup", "run", "result"]) el(id).hidden = stage !== id;
    }

    function start(questions, title, sourceFormat = [...formats].find(input => input.checked).value) {
      mode = title;
      format = sourceFormat;
      index = 0;
      active = questions.map(q => ({
        q, choices: format === "choice" ? shuffled([q[2], ...q[3]]) : [],
        answer: "", grade: null
      }));
      show("run");
      showQuestion();
    }

    function showQuestion() {
      const entry = active[index];
      el("mode").textContent = mode;
      el("progress").textContent = `${index + 1} z ${active.length} · ${active.filter(e => e.answer.trim()).length} zapisanych`;
      el("question").replaceChildren(physicsText(entry.q[1]));
      el("open").hidden = format !== "open";
      el("options").hidden = format !== "choice";
      el("options").replaceChildren();
      el("answer").value = format === "open" ? entry.answer : "";
      for (const [i, choice] of entry.choices.entries()) {
        const label = create("label", "", "quiz-option");
        const input = create("input");
        input.type = "radio";
        input.name = "quiz-choice";
        input.value = choice;
        input.checked = entry.answer === choice;
        input.addEventListener("change", saveAnswer);
        label.append(input, create("span", "ABCD"[i] + ".", "quiz-letter"), create("span", choice));
        el("options").append(label);
      }
      el("prev").disabled = index === 0;
      el("next").textContent = index === active.length - 1 ? "Oddaj test" : "Dalej";
      el("question").focus();
    }

    function saveAnswer() {
      active[index].answer = format === "open"
        ? el("answer").value
        : el("options").querySelector("input:checked")?.value ?? "";
      el("progress").textContent = `${index + 1} z ${active.length} · ${active.filter(e => e.answer.trim()).length} zapisanych`;
    }

    function summarize() {
      const correct = active.filter(e => e.grade === true).length;
      const waiting = active.filter(e => e.grade === null).length;
      el("score").textContent = waiting
        ? `Samosprawdzenie: ${active.length - waiting}/${active.length} ocenionych`
        : `Wynik: ${correct}/${active.length}`;
      el("result-note").textContent = format === "open"
        ? "Porównaj sens odpowiedzi, wzór, jednostkę i rozumowanie — nie musisz używać tych samych słów. Puste odpowiedzi trafiają do powtórki."
        : "Zobacz, skąd bierze się poprawna odpowiedź. Niezaznaczone pytania też trafiają do powtórki.";
      el("retry").hidden = !waiting && correct === active.length;
      el("retry").disabled = waiting > 0;
      el("retry").textContent = waiting ? "Oceń odpowiedzi, by powtórzyć błędy" : "Powtórz błędy";
    }

    function finish() {
      const review = active.map(entry => {
        const [topic, question, correct, , explanation] = entry.q;
        if (!entry.answer.trim()) entry.grade = false;
        else if (format === "choice") entry.grade = entry.answer === correct;
        const item = create("li");
        const status = create("p", "", "quiz-verdict");
        const updateStatus = () => {
          status.dataset.grade = entry.grade === null ? "pending" : entry.grade ? "right" : "wrong";
          status.textContent = (entry.grade === null ? "Do oceny"
            : entry.grade ? "Zaliczone" : entry.answer.trim() ? "Do powtórki" : "Brak odpowiedzi")
            + " · " + names.get(topic);
        };
        updateStatus();
        const answer = create("div", "", "quiz-review-answer");
        answer.append(create("strong", "Twoja odpowiedź: "), document.createTextNode(entry.answer.trim() || "—"));
        const expected = create("p");
        expected.append(create("strong", "Odpowiedź wzorcowa: "), physicsText(correct));
        item.append(status, create("h3", question), answer, expected, create("p", explanation));
        const lesson = create("a", "Wróć do teorii: " + names.get(topic), "quiz-theory");
        lesson.href = "#nauka/" + topic;
        item.append(lesson);
        if (format === "open" && entry.answer.trim()) {
          const row = create("div", "", "row");
          const yes = create("button", "Zaliczam", "btn");
          const no = create("button", "Do powtórki", "btn");
          function rate(grade) {
            entry.grade = grade;
            yes.setAttribute("aria-pressed", grade === true);
            no.setAttribute("aria-pressed", grade === false);
            updateStatus();
            summarize();
          }
          for (const [button, grade] of [[yes, true], [no, false]]) {
            button.type = "button";
            button.setAttribute("aria-pressed", "false");
            button.addEventListener("click", () => rate(grade));
          }
          row.append(yes, no);
          item.append(row);
        }
        return item;
      });
      el("review").replaceChildren(...review);
      summarize();
      show("result");
      el("score").focus();
    }

    el("answer").addEventListener("input", saveAnswer);
    el("form").addEventListener("submit", event => {
      event.preventDefault();
      saveAnswer();
      if (index === active.length - 1) finish();
      else { index++; showQuestion(); }
    });
    el("prev").addEventListener("click", () => {
      if (index > 0) { saveAnswer(); index--; showQuestion(); }
    });
    el("mixed").addEventListener("click", () => start(shuffled(QUIZ_BANK).slice(0, 6), "Miks bez schematu"));
    el("balanced").addEventListener("click", () => start(
      shuffled([...banks.values()].map(questions => shuffled(questions)[0])), "Po jednym z każdego działu"
    ));
    el("practice").addEventListener("click", () => start(shuffled(banks.get(el("topic").value)), names.get(el("topic").value)));
    el("sample").addEventListener("click", () => start(QUIZ_ARCHIVE, "Archiwalny test 23/24"));
    el("retry").addEventListener("click", () => start(active.filter(e => e.grade === false).map(e => e.q), "Powtórka błędów", format));
    const reset = () => { show("setup"); el("mixed").focus(); };
    el("reset").addEventListener("click", reset);
    el("exit").addEventListener("click", () => {
      if (!active.some(e => e.answer.trim()) || window.confirm("Przerwać test? Bieżące odpowiedzi nie zostaną zapisane.")) reset();
    });
  };
})();
