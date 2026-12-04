export default async function haalBlogpostsOp() {
  const antwoord = await fetch("/api/BlogPost");
  const jsonLijstje = await antwoord.json();

  return jsonLijstje;
}

export async function haalBlogpostById(id) {
  return await fetch(`/api/BlogPost/${id}`);
}

export async function maakBlogpost(titel, inhoud, publicatieDatum) {
  return await fetch(`/api/BlogPost`, {
    method: "Post",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titel: titel,
      inhoud: inhoud,
      publicatieDatum: publicatieDatum,
    }),
  });
}

export async function updateBlogpost(id, titel, inhoud, publicatieDatum) {
  return await fetch(`/api/BlogPost/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titel: titel,
      inhoud: inhoud,
      publicatieDatum: publicatieDatum,
    }),
  });
}

export async function verwijderBlogpost(id) {
  return await fetch(`/api/BlogPost/${id}`, {
    method: "DELETE",
  });
}
