export default async function loguit() {
  try {
    const antwoord = await fetch("/Account/signout", {
      method: "POST",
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
  return await fetch("/Account/check_Account");
}

export async function logIN(email, wachtwoord) {
  return await fetch("/Account/login", {
    method: "Post",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: email,
      wachtwoord: wachtwoord,
    }),
  });
}

export async function registreer(email, wachtwoord) {
  return await fetch("/Account/register", {
    method: "Post",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email,
      wachtwoord: wachtwoord,
    }),
  });
}
