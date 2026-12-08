import React, { useState } from "react";
import { IngelogdAlsContext } from "../../context/GebruikersContext";
import { useNavigate } from "react-router";
import { registreer } from "../../api/account";

// de api stuurt per regel die fout gaat een code terug, hier zet ik die om naar nederlands
const vertaling = {
  PasswordTooShort: "je wachtwoord moet minimaal 10 tekens zijn",
  PasswordRequiresUniqueChars: "je wachtwoord moet minimaal 5 verschillende tekens hebben",
  PasswordRequiresDigit: "je wachtwoord mist een cijfer (0-9)",
  PasswordRequiresUpper: "je wachtwoord mist een hoofdletter (A-Z)",
  PasswordRequiresLower: "je wachtwoord mist een kleine letter (a-z)",
  PasswordRequiresNonAlphanumeric: "je wachtwoord mist een vreemd teken, zoals ! ? of .",
  DuplicateUserName: "er bestaat al een account met dit email",
  DuplicateEmail: "er bestaat al een account met dit email",
  InvalidUserName: "dit is geen geldig email",
  InvalidEmail: "dit is geen geldig email",
};

async function leesFoutmeldingen(antwoord) {
  try {
    const data = await antwoord.json();

    // fout van identity: een lijst met { code, description }
    if (Array.isArray(data)) {
      const meldingen = data.map((fout) => vertaling[fout.code] ?? fout.description);
      // DuplicateUserName en DuplicateEmail geven dezelfde tekst, dus dubbele eruit
      return [...new Set(meldingen)];
    }

    // fout van de DTO ([Required], [EmailAddress]): { errors: { email: [...], wachtwoord: [...] } }
    if (data.errors) {
      return Object.values(data.errors).flat();
    }
  } catch {
    // geen json terug gekregen, dan valt hij door naar de melding hieronder
  }
  return ["ongeldige invoer"];
}

export default function Register() {
  const [eersteWW, setEersteWW] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");
  const navigate = useNavigate();
  const [komenNietOvereen, setKomenNietOvereen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [foutmeldingen, setFoutmeldingen] = useState([]);
  const [loading, setLoading] = useState(false);

  async function register(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const ww1 = formData.get("eersteWW");
    const ww2 = formData.get("tweedeWW");

    if (ww1 === ww2) {
      setKomenNietOvereen(false);
      setLoading(true);
      try {
        console.log("ik ben in de try en gefetchefd");
        const antwoord = await registreer(formData.get("email"), ww1);
        setLoading(false);
        setErrorMessage("");
        setFoutmeldingen([]);

        if (antwoord.status == 400) {
          setFoutmeldingen(await leesFoutmeldingen(antwoord));
        } else if (!antwoord.ok) {
          setErrorMessage(
            antwoord.status + ": de server doet het even niet, probeer het over 20 seconden opnieuw",
          );
        } else {
          console.log("succesvol ingelogd");

          navigate("/loginpagina");
        }
      } catch (error) {
        console.log("in de catch vriend");
        setErrorMessage(error.name);
      }
    } else {
      setKomenNietOvereen(true);
    }
  }

  return (
    <div>
      {loading && <h1 style={{ fontSize: 50 }}>AAN HET LADEN......</h1>}

      <form onSubmit={register}>
        <label htmlFor="email"> tik een email in</label> <br />
        <input type="email" id="email" name="email"></input>
        <br />
        <label htmlFor="wachtwoord1"> tik een wachtwoord in</label> <br />
        <input type="password" id="wachtwoord1" name="eersteWW"></input> <br />
        <label htmlFor="wachtwoord2">
          {" "}
          tik nog een keer je wachtwoord in
        </label>{" "}
        <br />
        <input type="password" id="wachtwoord2" name="tweedeWW"></input>
        <br />
        <b style={{ color: "red" }}>{errorMessage}</b>
        {foutmeldingen.length > 0 && (
          <ul style={{ color: "red" }}>
            {foutmeldingen.map((melding) => (
              <li key={melding}>{melding}</li>
            ))}
          </ul>
        )}
        <br></br>
        {komenNietOvereen && (
          <b style={{ color: "red" }}>Wachtwoorden komen niet overeen!!!</b>
        )}
        <br />
        <button>Registreer</button>
      </form>
    </div>
  );
}
