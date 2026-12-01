export default async function haalreposop() {
  const antwoord = await fetch("/Projects");
  const jsonlijstje = await antwoord.json();

  return jsonlijstje;
}

export async function haalprojectById(id) {
  return await fetch(`/Projects/${id}`);
}
