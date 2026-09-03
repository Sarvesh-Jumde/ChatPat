const API_BASE_URL = import.meta.env.VITE_BASE_URL;
const API_URL = `${API_BASE_URL}/ChatPat/api/v1/recipe`;

export async function requestRecipe(ingredients) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ingredients }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok)
    throw new Error(
      data?.detail || "The kitchen is temporarily closed. Please try again.",
    );
  return data;
}
