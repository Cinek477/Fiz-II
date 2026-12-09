const STUDY_ARCHIVE = { id: "kolos2-23-24", title: "Odpowiedzi do kolosa 2 — rok 23/24", href: "./odpowiedzi-kolos2.html" };
let archiveQuestion = 0;

function renderStudy(topic, completed, save, focus) {
  const indexItems = [...LESSONS, STUDY_ARCHIVE];
  const lesson = indexItems.find(item => item.id === topic) ?? LESSONS[0];
  const next = LESSONS[LESSONS.indexOf(lesson) + 1];
  const node = (tag, text, cls) => {
    const element = document.createElement(tag);
    if (text) element.append(physicsText(text));
    if (cls) element.className = cls;
    return element;
  };
  const link = (text, href, cls) => {
    const anchor = node("a", text, cls);
    anchor.href = href;
    return anchor;
  };
  const block = title => {
    const wrapper = node("div", "", "lesson-block");
    wrapper.append(node("h3", title));
    return wrapper;
  };
  const list = (items, tag = "ul") => {
    const ul = node(tag);
    ul.append(...items.map(text => node("li", text)));
    return ul;
  };
  const disclose = (title, ...content) => {
    const details = node("details");
    details.append(node("summary", title), ...content);
    return details;
  };
  const addMagnetismAnswers = (section, questions) => {
    for (const [prompt, equation, steps] of questions) {
      section.append(disclose(prompt, node("p", equation, "lesson-equation"), list(steps, "ol")));
    }
  };
  const progress = document.getElementById("study-progress");
  const topics = document.getElementById("study-topics");
  const select = document.getElementById("study-select");
  const article = document.getElementById("study-lesson");

  function updateIndex() {
    progress.textContent = `${LESSONS.filter(item => completed[item.id]).length}/${LESSONS.length} przerobionych`;
    topics.replaceChildren(...indexItems.map(item => {
      const li = node("li");
      const anchor = link(item.title, "#nauka/" + item.id);
      if (item === lesson) anchor.setAttribute("aria-current", "page");
      if (item !== STUDY_ARCHIVE && completed[item.id]) anchor.append(node("span", "Przerobiony", "study-done"));
      li.append(anchor);
      return li;
    }));
    select.replaceChildren(...indexItems.map(item => new Option(item.title, item.id, false, item === lesson)));
  }
  updateIndex();
  select.onchange = () => { location.hash = "nauka/" + select.value; };

  const title = node("h2", lesson.title);
  title.tabIndex = -1;
  title.id = "lesson-title";
  article.setAttribute("aria-labelledby", title.id);
  const header = node("header");
  function focusTitle() {
    if (focus) {
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: "start" });
    }
  }
  if (lesson === STUDY_ARCHIVE) {
    header.append(title);
    const magnetism = LESSONS.find(item => item.id === "indukcja")?.examAnswers;
    if (typeof QUIZ_ARCHIVE === "undefined" || !QUIZ_ARCHIVE.length || !magnetism?.length) {
      header.append(node("p", "Nie udało się wczytać kart. Otwórz wersję zapasową z wszystkimi odpowiedziami."));
      article.replaceChildren(header, link("Otwórz pełną listę odpowiedzi", STUDY_ARCHIVE.href));
      focusTitle();
      return;
    }
    const tests = QUIZ_ARCHIVE.map(([, question, equation, , solution]) => ({ question, equation, solution }));
    const questions = tests.concat(magnetism.map(([question, equation, steps]) =>
      ({ question: question.replace(/^\d+\. /, ""), equation, steps })));
    const toolbar = node("div", "", "archive-toolbar");
    const pickerLabel = node("label", "Wybierz zadanie");
    const picker = node("select");
    picker.id = "archive-question";
    pickerLabel.htmlFor = picker.id;
    const groups = [
      ["Test 23/24", 0, tests.length],
      ["Magnetyzm", tests.length, questions.length]
    ];
    for (const [label, start, end] of groups) {
      const group = node("optgroup");
      group.label = label;
      questions.slice(start, end).forEach(({question}, i) => group.append(new Option(`${i + 1}. ${question}`, String(start + i))));
      picker.append(group);
    }
    toolbar.append(pickerLabel, picker);

    const actions = node("div", "", "archive-actions");
    const previous = node("button", "Poprzednie", "btn");
    const nextQuestion = node("button", "Następne", "btn");
    previous.type = nextQuestion.type = "button";
    const position = node("span", "", "archive-position");
    position.setAttribute("role", "status");
    actions.append(previous, position, nextQuestion);
    const card = node("div", "", "lesson-block archive-card");

    function showQuestion(index) {
      if (index < 0 || index >= questions.length) return;
      archiveQuestion = index;
      const [group, start, end] = groups.find(([, , end]) => index < end);
      const {question, equation, solution, steps} = questions[index];
      position.textContent = `${group}: ${index - start + 1} z ${end - start}`;
      picker.value = String(index);
      previous.disabled = index === 0;
      nextQuestion.disabled = index === questions.length - 1;
      card.replaceChildren(node("h3", question), node("p", equation, "lesson-equation"),
        steps ? list(steps, "ol") : node("p", solution));
    }
    picker.onchange = () => showQuestion(Number(picker.value));
    previous.onclick = () => showQuestion(archiveQuestion - 1);
    nextQuestion.onclick = () => showQuestion(archiveQuestion + 1);
    article.replaceChildren(header, toolbar, actions, card);
    showQuestion(Math.min(archiveQuestion, questions.length - 1));
    focusTitle();
    return;
  }
  header.append(title, node("p", lesson.lead, "lesson-lead"), list(lesson.goals));

  const laws = block("Prawa i wzory: kiedy ich użyć");
  for (const [name, equation, explanation] of lesson.laws) {
    const rule = node("div", "", "lesson-rule");
    rule.append(node("h4", name), node("p", equation, "lesson-equation"), node("p", explanation));
    laws.append(rule);
  }

  const examples = block("Zadania krok po kroku");
  for (const [name, prompt, solution] of lesson.examples) {
    const example = node("div", "", "lesson-example");
    example.append(node("h4", name), node("p", prompt), disclose("Pokaż rozwiązanie", list(solution, "ol")));
    examples.append(example);
  }

  const traps = block("Na czym łatwo się pomylić");
  traps.classList.add("lesson-traps");
  traps.append(list(lesson.traps));
  const recall = block("Odpowiedz bez podglądania");
  for (const [prompt, answer] of lesson.recall) recall.append(disclose(prompt, node("p", answer)));
  const exam = [];
  if (lesson.examAnswers?.length) {
    const section = block("Kolos 2: pięć pytań z magnetyzmu");
    section.append(node("p", "Spróbuj odpowiedzieć na głos. Następnie odsłoń wzór i sprawdź uzasadnienie."));
    addMagnetismAnswers(section, lesson.examAnswers);
    exam.push(section);
  }

  const actions = node("footer", "", "lesson-actions");
  const done = node("button", "", "btn");
  done.type = "button";
  function updateDone() {
    done.textContent = completed[lesson.id] ? "Cofnij oznaczenie" : "Oznacz dział jako przerobiony";
    done.setAttribute("aria-pressed", String(Boolean(completed[lesson.id])));
  }
  updateDone();
  done.onclick = () => {
    completed[lesson.id] = !completed[lesson.id];
    save(completed);
    updateIndex();
    updateDone();
  };
  actions.append(done, link("Ćwicz ten dział", "#kolokwium/" + lesson.id, "btn lesson-practice"));
  if (next) actions.append(link("Następny dział: " + next.title, "#nauka/" + next.id, "lesson-next"));
  else actions.append(link("Zrób próbny test", "#kolokwium", "lesson-next"));
  article.replaceChildren(header, laws, ...exam, examples, traps, recall, actions);
  focusTitle();
}
