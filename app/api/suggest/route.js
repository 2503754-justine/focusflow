// jcortez3
import { NextResponse } from "next/server";
import { fallbackSuggestions, sanitizeSuggestions } from "@/lib/planner";

async function geminiSuggestions(goal, apiKey) {
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const prompt =
    "You are a productivity assistant. Break the user's goal into 4 to 7 concrete, actionable subtasks in logical order. " +
    'Respond ONLY with a JSON array of objects with keys: "title" (string, max 80 characters, starts with a verb), ' +
    '"priority" ("low" | "medium" | "high"), "estimateMinutes" (integer 5-240). Goal: ' +
    goal;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.6 }
      }),
      signal: AbortSignal.timeout(15000)
    }
  );
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(`HTTP ${res.status} ${detail?.error?.message ?? ""}`.trim());
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "[]";
  return sanitizeSuggestions(JSON.parse(text));
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const goal = typeof body?.goal === "string" ? body.goal.trim() : "";
  if (goal.length < 5 || goal.length > 200) {
    return NextResponse.json(
      { error: "Goal must be between 5 and 200 characters." },
      { status: 400 }
    );
  }
  const apiKey = process.env.GEMINI_API_KEY;
  let reason = "GEMINI_API_KEY is not set on the server.";
  if (apiKey) {
    try {
      const suggestions = await geminiSuggestions(goal, apiKey);
      if (suggestions.length) return NextResponse.json({ source: "gemini", suggestions });
      reason = "Gemini returned no usable suggestions.";
    } catch (err) {
      reason = `Gemini request failed: ${err.cause?.code ?? err.message}`.slice(0, 200);
      console.error("Gemini request failed, using fallback planner:", err.message, err.cause ?? "");
    }
  }
  return NextResponse.json({ source: "fallback", reason, suggestions: fallbackSuggestions(goal) });
}
