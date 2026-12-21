
"use strict";

const $ = id => document.getElementById(id);

function invalidateDraw() {
  state.assignments = {};
  state.revealed = [];

  save();

  $("gift").style.display = "none";
  $("drawStatus").textContent =
    "Změna nastavení zrušila předchozí losování.";

  $("revealStatus").textContent = "";
}

function render() {
  $("people").innerHTML = "";

  state.people.forEach(name => {
    const item = document.createElement("div");
    item.className = "person";

    const label = document.createElement("span");
    label.textContent = name;

    const btn = document.createElement("button");
    btn.textContent = "×";
    btn.title = "Odebrat " + name;
    btn.setAttribute("aria-label", "Odebrat " + name);

    btn.addEventListener("click", () => removePerson(name));

    item.append(label, btn);
    $("people").append(item);
  });

  $("peopleCount").textContent =
    "Počet účastníků: " + state.people.length;

  ["giver", "receiver", "revealName"].forEach(id => {
    const select = $(id);
    const old = select.value;

    select.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";

    placeholder.textContent =
      id === "giver" ? "Kdo nesmí obdarovat?" :
      id === "receiver" ? "Koho nesmí vylosovat?" :
      "Vyber své jméno...";

    select.append(placeholder);

    state.people.forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      select.append(option);
    });

    if (state.people.includes(old)) {
      select.value = old;
    }
  });

  $("exceptions").innerHTML = "";

  state.exceptions.forEach((ex, index) => {
    const div = document.createElement("div");
    div.className = "exception";

    const text = document.createElement("span");
    text.textContent = ex.from + " → " + ex.to;

    const btn = document.createElement("button");
    btn.textContent = "Odebrat ×";

    btn.addEventListener("click", () => {
      state.exceptions.splice(index, 1);
      invalidateDraw();
      render();
    });

    div.append(text, btn);
    $("exceptions").append(div);
  });

  const valid =
    state.people.length >= 2 &&
    Object.keys(state.assignments).length === state.people.length;

  $("drawStatus").textContent = valid
    ? "Losování je připraveno. Rozdejte zařízení účastníkům."
    : "Zatím nebylo úspěšně vylosováno.";
}

function addPerson() {
  const name = $("nameInput").value.trim();

  if (!name) {
    return alert("Zadejte jméno účastníka.");
  }

  if (state.people.some(
    p => p.toLocaleLowerCase("cs") === name.toLocaleLowerCase("cs")
  )) {
    return alert("Toto jméno už v seznamu je.");
  }

  state.people.push(name);

  invalidateDraw();

  $("nameInput").value = "";
  render();
}

function removePerson(name) {
  if (!confirm("Opravdu odebrat účastníka " + name + "?")) {
    return;
  }

  state.people = state.people.filter(p => p !== name);

  state.exceptions = state.exceptions.filter(
    e => e.from !== name && e.to !== name
  );

  invalidateDraw();
  render();
}

function addException() {
  const from = $("giver").value;
  const to = $("receiver").value;

  if (!from || !to) {
    return alert("Vyberte oba účastníky.");
  }

  if (from === to) {
    return alert("Účastník nemůže být zakázanou dvojicí sám sobě.");
  }

  if (state.exceptions.some(e => e.from === from && e.to === to)) {
    return alert("Tato výjimka už existuje.");
  }

  state.exceptions.push({ from, to });

  invalidateDraw();
  render();
}

function makeDraw() {
  if (state.people.length < 2) {
    return alert("Pro losování jsou potřeba alespoň dva účastníci.");
  }

  if (
    state.revealed.length > 0 &&
    !confirm("Nové losování smaže dosavadní odhalení. Pokračovat?")
  ) {
    return;
  }

  const result = createDraw(state.people, state.exceptions);

  if (!result) {
    return alert(
      "Pro toto nastavení neexistuje platné rozlosování. " +
      "Zkuste odstranit některé zakázané dvojice."
    );
  }

  state.assignments = result;
  state.revealed = [];

  save();

  $("gift").style.display = "none";
  $("revealStatus").textContent = "";
  $("drawStatus").textContent =
    "Losování úspěšně dokončeno. Každý má právě jednoho obdarovávaného.";

  render();
}

function reveal() {
  const name = $("revealName").value;

  if (Object.keys(state.assignments).length !== state.people.length ||
      state.people.length < 2) {
    return alert("Nejdříve je potřeba vylosovat dvojice.");
  }

  if (!name) {
    return alert("Vyberte své jméno.");
  }

  if (state.revealed.includes(name)) {
    return alert("Tento účastník už svůj výsledek odhalil.");
  }

  $("recipient").textContent = state.assignments[name];
  $("gift").style.display = "block";

  $("revealStatus").textContent =
    "Výsledek je zobrazen. Po přečtení jej skryjte.";
}

function hideGift() {
  const name = $("revealName").value;

  if (
    name &&
    $("gift").style.display === "block" &&
    !state.revealed.includes(name)
  ) {
    state.revealed.push(name);
    save();
  }

  $("gift").style.display = "none";
  $("recipient").textContent = "";
  $("revealName").value = "";

  $("revealStatus").textContent =
    "Výsledek skryt. Zařízení může převzít další účastník.";
}

async function copyMessage() {
  const name = $("revealName").value;
  const recipient = $("recipient").textContent;

  if (!name || !recipient) return;

  const message =
    "Ahoj! Na Tajného Ježíška jsem si vylosoval/a právě tebe, " +
    recipient +
    ". Už se těším, až ti udělám radost! 🎄";

  try {
    await navigator.clipboard.writeText(message);
    $("revealStatus").textContent = "Vzkaz byl zkopírován.";
  } catch (error) {
    const area = document.createElement("textarea");
    area.value = message;
    document.body.append(area);
    area.select();

    const success = document.execCommand("copy");
    area.remove();

    $("revealStatus").textContent = success
      ? "Vzkaz byl zkopírován."
      : "Kopírování se nezdařilo.";
  }
}

function resetDraw() {
  if (!confirm("Opravdu zrušit celé losování a všechna odhalení?")) {
    return;
  }

  state.assignments = {};
  state.revealed = [];

  save();

  $("gift").style.display = "none";
  $("recipient").textContent = "";
  $("revealStatus").textContent = "";

  render();
}

// Události tlačítek
$("addPerson").addEventListener("click", addPerson);

$("nameInput").addEventListener("keydown", event => {
  if (event.key === "Enter") addPerson();
});

$("addException").addEventListener("click", addException);
$("draw").addEventListener("click", makeDraw);
$("resetDraw").addEventListener("click", resetDraw);
$("reveal").addEventListener("click", reveal);
$("hideGift").addEventListener("click", hideGift);
$("copyMessage").addEventListener("click", copyMessage);

// Inicializace aplikace
load();
render();
