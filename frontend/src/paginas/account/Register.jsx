import React, { useState } from "react";
import { IngelogdAlsContext } from "../../context/GebruikersContext";
import { useNavigate } from "react-router";
import { registreer } from "../../api/account";

async function leesFoutmeldingen(antwoord) {
  const data = await antwoord.json();

  if (data.errors) {
    return Object.values(data.errors).flat();
  }

  return data.map((fout) => fout.description);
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
