export default async function haalblogpostsop() {
  const antwoord = await fetch("/api/BlogPost");
  const jsonlijstje = await antwoord.json();

  return jsonlijstje;
}

export async function haalblogpostById(id) {
  return await fetch(`/api/BlogPost/${id}`);
}
