import haalCsrfTokenOp from "./csrf";

export default async function haalBlogpostsOp() {
  const antwoord = await fetch("/api/BlogPost");
  const jsonLijstje = await antwoord.json();

  return jsonLijstje;
}

export async function haalBlogpostById(id) {
  return await fetch(`/api/BlogPost/${id}`);
}

export async function maakBlogpost(titel, inhoud, publicatieDatum) {
  const token = await haalCsrfTokenOp();

  return await fetch(`/api/BlogPost`, {
    method: "Post",
    headers: {
      "X-CSRF-TOKEN": token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      titel: titel,
      inhoud: inhoud,
      publicatieDatum: publicatieDatum,
    }),
  });
}

export async function updateBlogpost(id, titel, inhoud, publicatieDatum) {
  const token = await haalCsrfTokenOp();
  return await fetch(`/api/BlogPost/${id}`, {
    method: "PUT",
    headers: { "X-CSRF-TOKEN": token, "Content-Type": "application/json" },
    body: JSON.stringify({
      titel: titel,
      inhoud: inhoud,
      publicatieDatum: publicatieDatum,
    }),
  });
}

export async function verwijderBlogpost(id) {
  const token = await haalCsrfTokenOp();
  return await fetch(`/api/BlogPost/${id}`, {
    method: "DELETE",
    headers: { "X-CSRF-TOKEN": token },
  });
}
