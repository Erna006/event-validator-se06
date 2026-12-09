export function validateProposal(rawInput, existingProposals = []) {
  const errors = [];
  const title = typeof rawInput.eventTitle === "string" ? rawInput.eventTitle.trim() : "";
  const attendees = Number(rawInput.attendees);
  const budget = Number(rawInput.budget);
  const dateStr = rawInput.eventDate;

  if (title.length < 3 || title.length > 50) {
    errors.push("Event title must be between 3 and 50 characters.");
  }

  if (rawInput.attendees === "" || !Number.isInteger(attendees) || attendees < 10 || attendees > 200) {
    errors.push("Expected attendees must be a whole number between 10 and 200.");
  }

  if (rawInput.budget === "" || Number.isNaN(budget) || budget < 0 || budget > 1000) {
    errors.push("Requested budget must be a valid number between $0 and $1000.");
  }

  if (!dateStr) {
    errors.push("Event date is required.");
  } else {
    const [year, month, day] = dateStr.split("-").map(Number);
    const selectedDate = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(selectedDate.getTime()) || selectedDate <= today) {
      errors.push("Event date must be at least 1 day in the future.");
    }
  }

  const normalizedTitle = title.toLowerCase();
  const isDuplicate = existingProposals.some(
    (item) => item.eventTitle.toLowerCase() === normalizedTitle && item.eventDate === dateStr
  );
  if (isDuplicate) {
    errors.push("Duplicate proposal detected for this title and date.");
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitized: { eventTitle: title, attendees, eventDate: dateStr, budget }
  };
}