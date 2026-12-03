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
        setmelding(antwoord.status + ": je mag hier niet zijn");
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
        <input name="titel"></input>
        <br></br>
        <label htmlFor="beschrijving">de beschrijving:</label>
        <input name="beschrijving"></input>
        <br></br>
        <label htmlFor="Categorie">categorie:</label>
        <input name="categorie"></input>
        <br></br>
        <label htmlFor="GithubUrl">githuburl:</label>
        <input name="githuburl"></input>
        <br></br>
        <label htmlFor="Datum">en de datum graag:</label>
        <input name="datum"></input>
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
