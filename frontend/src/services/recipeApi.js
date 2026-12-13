const API_BASE_URL = (import.meta.env.VITE_BASE_URL || "").replace(/\/$/, "");
const API_URL = `${API_BASE_URL}/ChatPat/api/v1/recipe`;

const FALLBACK_ERROR = "The kitchen is temporarily closed. Please try again.";

export async function requestRecipe(ingredients) {
  let response;
  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients }),
    });
  } catch {
    throw new Error("I can't reach the kitchen. Check your connection and try again.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    // FastAPI validation errors return a list in `detail`, so only show plain strings.
    const message = typeof data?.detail === "string" ? data.detail : FALLBACK_ERROR;
    throw new Error(message);
  }
  return data;
}
