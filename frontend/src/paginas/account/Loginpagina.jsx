import React, { useContext, useState } from "react";
import { ingelogdAScontext } from "../../context/Gebruikerscontext";
import { useNavigate } from "react-router";
import { logIN } from "../../api/account";

export default function Loginpagina() {
  const { setgebruiker, checkditAccount } = useContext(ingelogdAScontext);

  const navigate = useNavigate();
  const [loading, setloading] = useState(false);
  const [foutmelding, setfoutmelding] = useState(false);
  const [email, setEmail] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");

  async function inloggen(e) {
    e.preventDefault();
    setloading(true);
    try {
      const antwoord = await logIN(email, wachtwoord);

      if (!antwoord.ok) {
        setloading(false);

        setfoutmelding(true);
      } else {
        await checkditAccount();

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

      {foutmelding && <p>VERKEERDE EMAIL OF WACHTWOORD</p>}
    </div>
  );
}
