import haalCsrfTokenOp from "./csrf";

export default async function logUit() {
  try {
    const token = await haalCsrfTokenOp();
    const antwoord = await fetch("/api/Account/signout", {
      method: "POST",
      headers: { "X-CSRF-TOKEN": token },
    });

    if (!antwoord.ok) {
      console.log(
        "kan niet uitloggen, probeer het later nog een keer " + antwoord.status,
      );
    }
    console.log("succesvol uitgelogd");
  } catch (error) {
    console.log(error);
  }
}

export async function checkAccount() {
  return await fetch("/api/Account/check_Account");
}

export async function logIn(email, wachtwoord) {
  const token = await haalCsrfTokenOp();
  return await fetch("/api/Account/login", {
    method: "Post",
    headers: {
      "X-CSRF-TOKEN": token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: email,
      wachtwoord: wachtwoord,
    }),
  });
}

export async function registreer(email, wachtwoord) {
  const token = await haalCsrfTokenOp();
  return await fetch("/api/Account/register", {
    method: "Post",
    headers: { "X-CSRF-TOKEN": token, "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email,
      wachtwoord: wachtwoord,
    }),
  });
}
