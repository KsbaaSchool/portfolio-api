export default async function haalProjectenop() {
  const antwoord = await fetch("/api/Projects");
  const jsonlijstje = await antwoord.json();

  return jsonlijstje;
}

export async function haalprojectById(id) {
  return await fetch(`/api/Projects/${id}`);
}
