export default async function haalProjectenOp() {
  const antwoord = await fetch("/api/Projects");
  const jsonLijstje = await antwoord.json();

  return jsonLijstje;
}

export async function haalProjectById(id) {
  return await fetch(`/api/Projects/${id}`);
}

export async function maakProject(
  titel,
  beschrijving,
  categorie,
  gitHubUrl,
  datum,
) {
  return await fetch(`/api/Projects`, {
    method: "Post",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titel: titel,
      beschrijving: beschrijving,
      Categorie: categorie,
      GitHubUrl: gitHubUrl,
      Datum: datum,
    }),
  });
}

export async function updateProject(
  id,
  titel,
  beschrijving,
  categorie,
  gitHubUrl,
  datum,
) {
  return await fetch(`/api/Projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titel: titel,
      beschrijving: beschrijving,
      Categorie: categorie,
      GitHubUrl: gitHubUrl,
      Datum: datum,
    }),
  });
}

export async function verwijderProject(id) {
  return await fetch(`/api/Projects/${id}`, {
    method: "DELETE",
  });
}
