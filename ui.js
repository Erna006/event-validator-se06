import { validateProposal } from "./validation.js";
import { createProposalRecord } from "./logic.js";

const STORAGE_KEY = "se06_event_proposals";
const form = document.getElementById("proposal-form");
const clearBtn = document.getElementById("clear-btn");
const errorBox = document.getElementById("error-box");
const successBox = document.getElementById("success-box");
const tbody = document.getElementById("proposals-tbody");

function loadProposals() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveProposals(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

function renderTable(proposals) {
  tbody.innerHTML = "";
  if (proposals.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.className = "empty";
    td.textContent = "No proposals submitted yet.";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  proposals.forEach((p) => {
    const tr = document.createElement("tr");
    const cells = [
      p.id,
      p.eventTitle,
      String(p.attendees),
      p.eventDate,
      `$${p.budget.toFixed(2)}`
    ];
    cells.forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });

    const statusTd = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `badge ${p.status === "Auto-Approved" ? "badge-auto" : "badge-dean"}`;
    badge.textContent = p.status;
    statusTd.appendChild(badge);
    tr.appendChild(statusTd);
    tbody.appendChild(tr);
  });
}

function showErrors(errors) {
  successBox.classList.add("hidden");
  errorBox.innerHTML = "";
  const ul = document.createElement("ul");
  errors.forEach((err) => {
    const li = document.createElement("li");
    li.textContent = err;
    ul.appendChild(li);
  });
  errorBox.appendChild(ul);
  errorBox.classList.remove("hidden");
}

function showSuccess(record) {
  errorBox.classList.add("hidden");
  successBox.textContent = `Proposal ${record.id} submitted successfully — Status: ${record.status}`;
  successBox.classList.remove("hidden");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const proposals = loadProposals();
  const rawInput = {
    eventTitle: document.getElementById("eventTitle").value,
    attendees: document.getElementById("attendees").value,
    eventDate: document.getElementById("eventDate").value,
    budget: document.getElementById("budget").value
  };

  const result = validateProposal(rawInput, proposals);
  if (!result.isValid) {
    showErrors(result.errors);
    return;
  }

  const record = createProposalRecord(result.sanitized, proposals);
  proposals.push(record);
  saveProposals(proposals);
  renderTable(proposals);
  showSuccess(record);
  form.reset();
});

clearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderTable([]);
  errorBox.classList.add("hidden");
  successBox.classList.add("hidden");
});

renderTable(loadProposals());