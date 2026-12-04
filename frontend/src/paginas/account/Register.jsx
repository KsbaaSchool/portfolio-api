import React, { useState } from "react";
import { ingelogdAScontext } from "../../context/Gebruikerscontext";
import { useNavigate } from "react-router";
import { registreer } from "../../api/account";

export default function Register() {
  const [eersteWW, setEersteWW] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");
  const navigate = useNavigate();
  const [komenNietOvereen, setKomenNietOvereen] = useState(false);
  const [errormessage, setErrormessage] = useState("");
  const [loading, setloading] = useState(false);

  async function register(e) {
    e.preventDefault();

    const formdata = new FormData(e.target);

    const ww1 = formdata.get("eersteWW");
    const ww2 = formdata.get("tweedeWW");

    if (ww1 === ww2) {
      setKomenNietOvereen(false);
      setloading(true);
      try {
        console.log("ik ben in de try en gefetchefd");
        const antwoord = await registreer(formdata.get("email"), ww1);
        setloading(false);

        if (antwoord.status == 400) {
          setErrormessage(
            "ongeldige invoer, minimaal 1 hoofdletter, en cijfer en vreemdetekent anders account bestaat al",
          );
        } else if (!antwoord.ok) {
          setErrormessage(antwoord.status + " user bestaat al");
        } else {
          console.log("succesvol ingelogd");

          navigate("/loginpagina");
        }
      } catch (error) {
        console.log("in de catch vriend");
        setErrormessage(error.name);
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
        <b style={{ color: "red" }}>{errormessage}</b>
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
