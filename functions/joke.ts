export async function onRequest(context: { request: Request }) {
  const url = new URL(context.request.url);
  const jokeId = url.searchParams.get("id"); // check for ?id=123

  let apiUrl = "https://icanhazdadjoke.com/";
  if (jokeId) apiUrl += `j/${jokeId}`;

  const res = await fetch(apiUrl, {
    headers: { Accept: "application/json" },
  });
  const data = await res.json();

  // Return the joke and its id
  return new Response(JSON.stringify({ joke: data.joke, id: data.id }), {
    headers: { "Content-Type": "application/json" },
  });
}
