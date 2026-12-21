
"use strict";

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function createDraw(people, exceptions) {
  if (people.length < 2) return null;

  const forbidden = new Set(
    exceptions.map(e => e.from + "\u0000" + e.to)
  );

  const recipients = {};
  const used = new Set();

  function assign(order, index) {
    if (index === order.length) return true;

    const giver = order[index];

    const options = shuffle(
      people.filter(person =>
        person !== giver &&
        !used.has(person) &&
        !forbidden.has(giver + "\u0000" + person)
      )
    );

    for (const recipient of options) {
      recipients[giver] = recipient;
      used.add(recipient);

      if (assign(order, index + 1)) return true;

      used.delete(recipient);
      delete recipients[giver];
    }

    return false;
  }

  for (let attempt = 0; attempt < 500; attempt++) {
    const order = shuffle([...people]);

    Object.keys(recipients).forEach(key => delete recipients[key]);
    used.clear();

    if (assign(order, 0)) {
      return { ...recipients };
    }
  }

  return null;
}
