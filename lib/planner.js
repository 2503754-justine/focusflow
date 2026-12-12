// jcortez3
const PRIORITIES = ["low", "medium", "high"];

const TEMPLATES = [
  {
    match: /(exam|test|quiz|study|review|midterm|finals?|lesson|subject)/i,
    steps: [
      ["List all topics and coverage for", "high", 20],
      ["Gather notes, slides and references for", "high", 30],
      ["Create a summary reviewer for", "medium", 60],
      ["Answer practice problems about", "high", 60],
      ["Review weak topics in", "medium", 45],
      ["Do a timed mock test for", "medium", 60]
    ]
  },
  {
    match: /(app|website|web|code|program|software|system|project|develop|build)/i,
    steps: [
      ["Define requirements and features for", "high", 45],
      ["Design the UI layout and data model for", "medium", 60],
      ["Set up the repository and tools for", "medium", 30],
      ["Implement the core features of", "high", 180],
      ["Test and fix bugs in", "high", 60],
      ["Deploy and document", "medium", 45]
    ]
  },
  {
    match: /(essay|paper|report|thesis|research|article|write|writing)/i,
    steps: [
      ["Choose the topic and thesis for", "high", 30],
      ["Research and collect sources for", "high", 90],
      ["Write an outline for", "medium", 30],
      ["Write the first draft of", "high", 120],
      ["Revise and proofread", "medium", 60],
      ["Format citations and submit", "low", 20]
    ]
  },
  {
    match: /(event|party|birthday|meeting|seminar|wedding|celebration)/i,
    steps: [
      ["Set the date, budget and guest list for", "high", 30],
      ["Book the venue for", "high", 45],
      ["Send invitations for", "medium", 30],
      ["Arrange food and supplies for", "medium", 60],
      ["Prepare the program and schedule for", "medium", 45],
      ["Confirm final details of", "low", 20]
    ]
  },
  {
    match: /(trip|travel|vacation|tour|visit)/i,
    steps: [
      ["Set budget and dates for", "high", 30],
      ["Book transportation for", "high", 45],
      ["Book accommodation for", "high", 45],
      ["Create an itinerary for", "medium", 60],
      ["Pack essentials for", "low", 45]
    ]
  }
];

const GENERIC = [
  ["Define the desired outcome of", "high", 15],
  ["Research what is needed for", "medium", 45],
  ["Break into milestones:", "medium", 30],
  ["Schedule time blocks for", "medium", 15],
  ["Complete the first milestone of", "high", 90],
  ["Review progress on", "low", 20]
];

function shortGoal(goal) {
  const g = goal
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.!?]+$/, "")
    .replace(
      /^(i (want|need|have) to |help me )?(prepare for|study for|get ready for|plan|organi[sz]e|create|build|make|develop|write|finish|complete|start|do)\s+/i,
      ""
    )
    .replace(/^(my|a|an|the|our)\s+/i, "the ");
  return g.length > 50 ? g.slice(0, 47) + "..." : g;
}

export function fallbackSuggestions(goal) {
  const template = TEMPLATES.find((t) => t.match.test(goal));
  const steps = template ? template.steps : GENERIC;
  const g = shortGoal(goal);
  return steps.map(([prefix, priority, estimateMinutes]) => ({
    title: `${prefix} ${g}`.slice(0, 100),
    priority,
    estimateMinutes
  }));
}

export function sanitizeSuggestions(raw) {
  const list = Array.isArray(raw) ? raw : Array.isArray(raw?.tasks) ? raw.tasks : [];
  return list
    .map((s) => ({
      title: String(s?.title ?? "").trim().slice(0, 100),
      priority: PRIORITIES.includes(s?.priority) ? s.priority : "medium",
      estimateMinutes: Math.min(600, Math.max(5, Math.round(Number(s?.estimateMinutes) || 30)))
    }))
    .filter((s) => s.title.length >= 3)
    .slice(0, 8);
}
