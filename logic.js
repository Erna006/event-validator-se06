export function evaluateRoutingStatus(attendees, budget) {
  if (attendees <= 50 && budget <= 200) {
    return "Auto-Approved";
  }
  return "Requires Dean Review";
}

export function generateProposalId(existingCount) {
  const nextNum = String(existingCount + 1).padStart(4, "0");
  return `EVT-${nextNum}`;
}

export function createProposalRecord(sanitizedInput, existingProposals) {
  const status = evaluateRoutingStatus(sanitizedInput.attendees, sanitizedInput.budget);
  return {
    id: generateProposalId(existingProposals.length),
    eventTitle: sanitizedInput.eventTitle,
    attendees: sanitizedInput.attendees,
    eventDate: sanitizedInput.eventDate,
    budget: Number(sanitizedInput.budget.toFixed(2)),
    status,
    createdAt: new Date().toISOString()
  };
}