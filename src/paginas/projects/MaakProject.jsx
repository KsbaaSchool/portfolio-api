import React, { useState } from "react";
import { maakProject } from "../../api/projects";

export default function MaakProject() {
  const [melding, setmelding] = useState("");

  async function postProject(e) {
    e.preventDefault();
    const form = e.target;

    const formdata = new FormData(form);

    try {
      const antwoord = await maakProject(
        formdata.get("titel"),
        formdata.get("beschrijving"),
        formdata.get("categorie"),
        formdata.get("githuburl"),
        formdata.get("datum"),
      );

      if (antwoord.status === 403) {
        setmelding(antwoord.status + ": je mag dit niet doen");
      } else if (antwoord.status === 401) {
        setmelding(antwoord.status + " : Je bent niet ingelogd!");
      } else if (!antwoord.ok) {
        setmelding(
          antwoord.status +
            ": verkeerde waarde(s) ingetikt, waarschijnlijk de datum is fout, de datum moet zo: JJJJ-MM-DD",
        );
      } else {
        setmelding("gelukt! Project is aangemaakt!");

        console.log(await antwoord.json());
      }
    } catch (error) {
      setmelding(error.message);
    }
  }

  return (
    <div>
      <form onSubmit={postProject}>
        <label htmlFor="titel">tik hier de titel van het project:</label>
        <input id="titel" name="titel"></input>
        <br></br>
        <label htmlFor="beschrijving">de beschrijving:</label>
        <input id="beschrijving" name="beschrijving"></input>
        <br></br>
        <label htmlFor="Categorie">categorie:</label>
        <input id="Categorie" name="categorie"></input>
        <br></br>
        <label htmlFor="GithubUrl">githuburl:</label>
        <input id="GithubUrl" name="githuburl"></input>
        <br></br>
        <label htmlFor="Datum">en de datum graag:</label>
        <input id="Datum" name="datum"></input>
        <br></br>

        <button> sumbit</button>

        <br></br>

        <b>
          <p>{melding}</p>
        </b>
      </form>
    </div>
  );
}
