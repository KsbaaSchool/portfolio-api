export default async function haalProjectenop() {
  const antwoord = await fetch("/api/Projects");
  const jsonlijstje = await antwoord.json();

  return jsonlijstje;
}

export async function haalprojectById(id) {
  return await fetch(`/api/Projects/${id}`);
}

export async function maakProject(
  titel,
  beschrijving,
  categorie,
  githuburl,
  datum,
) {
  return await fetch(`/api/Projects`, {
    method: "Post",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titel: titel,
      beschrijving: beschrijving,
      Categorie: categorie,
      GitHubUrl: githuburl,
      Datum: datum,
    }),
  });
}

export async function updateProject(
  id,
  titel,
  beschrijving,
  categorie,
  githuburl,
  datum,
) {
  return await fetch(`/api/Projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titel: titel,
      beschrijving: beschrijving,
      Categorie: categorie,
      GitHubUrl: githuburl,
      Datum: datum,
    }),
  });
}

export async function verwijderProject(id) {
  return await fetch(`/api/Projects/${id}`, {
    method: "DELETE",
  });
}
