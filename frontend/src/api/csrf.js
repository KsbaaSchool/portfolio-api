export default async function haalCsrfTokenOp() {
  const antwoord = await fetch(`/api/Security/csrf`);
  const data = await antwoord.json();

  return data.token;
}
