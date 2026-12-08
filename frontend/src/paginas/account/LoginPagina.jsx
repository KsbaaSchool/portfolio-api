import React, { useContext, useState } from "react";
import { IngelogdAlsContext } from "../../context/GebruikersContext";
import { useNavigate } from "react-router";
import { logIn } from "../../api/account";

export default function LoginPagina() {
  const { setGebruiker, checkDitAccount } = useContext(IngelogdAlsContext);

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [foutmelding, setFoutmelding] = useState("");
  const [email, setEmail] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");

  async function inloggen(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const antwoord = await logIn(email, wachtwoord);

      if (!antwoord.ok) {
        setLoading(false);

        // 401: email of wachtwoord klopt niet (de api zegt expres niet welke van de twee)
        // 400: een veld is leeg of het email is ongeldig
        // de rest (bv 503): de server slaapt of doet het even niet
        if (antwoord.status == 401) {
          setFoutmelding("VERKEERDE EMAIL OF WACHTWOORD");
        } else if (antwoord.status == 400) {
          setFoutmelding("vul een geldig email en een wachtwoord in");
        } else {
          setFoutmelding(
            antwoord.status + ": de server doet het even niet, probeer het over 20 seconden opnieuw",
          );
        }
      } else {
        await checkDitAccount();

        navigate("/");
      }
    } catch (error) {
      console.log("kan niet fetche " + error);
    }
  }

  return (
    <div>
      {loading && <h1 style={{ fontSize: 50 }}>AAN HET LADEN......</h1>}

      <form onSubmit={inloggen}>
        <label htmlFor="email">Vul hier je email in</label>
        <br></br>
        <input
          id="email"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <br></br>

        <label htmlFor="wachtwoord">Vul hier je wachtwoord in</label>
        <br></br>

        <input
          type="password"
          id="wachtwoord"
          onChange={(e) => {
            setWachtwoord(e.target.value);
          }}
        />

        <br></br>

        <button> COME LOGIN</button>
      </form>

      {foutmelding && <p>{foutmelding}</p>}
    </div>
  );
}
