// Czytelna notacja bez zależności: nie każdy font obsługuje łączoną strzałkę nad wektorem.
function physicsText(text) {
  const fragment = document.createDocumentFragment();
  const notation = /([A-Za-zℓ])⃗|_([a-zA-Z0-9]+)|([∫∮∯])/g;
  let end = 0;
  for (const match of text.matchAll(notation)) {
    fragment.append(text.slice(end, match.index));
    if (match[1]) {
      const vector = document.createElement("span");
      vector.className = "physics-vector";
      const arrow = document.createElement("span");
      arrow.textContent = "→";
      arrow.setAttribute("aria-hidden", "true");
      vector.append(match[1], arrow);
      fragment.append(vector);
    } else if (match[2]) {
      const sub = document.createElement("sub");
      sub.textContent = match[2];
      fragment.append(sub);
    } else {
      const sign = document.createElement("span");
      sign.className = "physics-integral";
      sign.textContent = match[3];
      fragment.append(sign);
    }
    end = match.index + match[0].length;
  }
  fragment.append(text.slice(end));
  return fragment;
}
