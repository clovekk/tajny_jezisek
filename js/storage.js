
"use strict";

const STORAGE_KEY = "tajnyJezisek2026";

let state = {
  people: [],
  exceptions: [],
  assignments: {},
  revealed: []
};

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (
      data &&
      Array.isArray(data.people) &&
      Array.isArray(data.exceptions) &&
      Array.isArray(data.revealed) &&
      data.assignments &&
      typeof data.assignments === "object" &&
      !Array.isArray(data.assignments)
    ) {
      state = data;
    }
  } catch (error) {
    console.warn("Uložená data se nepodařilo načíst.", error);
  }
}
