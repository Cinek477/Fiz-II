const STUDY_ARCHIVE = { id: "kolos2-23-24", title: "Odpowiedzi do kolosa 2 — rok 23/24", href: "./odpowiedzi-kolos2.html" };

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
    function answer(question, equation, explanation) {
      const item = node("div", "", "archive-answer");
      item.append(node("h4", question), node("p", equation, "lesson-equation"), explanation);
      return item;
    }
    const testAnswers = block("Test 23/24: sześć pytań");
    testAnswers.append(...QUIZ_ARCHIVE.map(([, question, equation, , solution], i) =>
      answer(`${i + 1}. ${question}`, equation, node("p", solution))));
    const magnetismAnswers = block("Magnetyzm: pięć pytań otwartych");
    magnetismAnswers.append(...magnetism.map(([question, equation, steps]) =>
      answer(question, equation, list(steps, "ol"))));
    article.replaceChildren(header, testAnswers, magnetismAnswers);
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
