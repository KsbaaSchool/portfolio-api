import React from "react";

export default function ProjectLabels({ methodProject, melding, project }) {
  return (
    <div>
      <form onSubmit={methodProject}>
        <label htmlFor="titel">tik hier de titel van het Project:</label>
        <input id="titel" name="titel" defaultValue={project?.titel}></input>
        <br></br>
        <label htmlFor="beschrijving">beschrijving:</label>
        <input
          id="beschrijving"
          name="beschrijving"
          defaultValue={project?.beschrijving}
        ></input>
        <br></br>
        <label htmlFor="gitHubUrl">githuburl:</label>
        <input
          id="gitHubUrl"
          name="gitHubUrl"
          defaultValue={project?.gitHubUrl}
        ></input>
        <br></br>
        <label htmlFor="categorie">categorie:</label>
        <input
          id="categorie"
          name="categorie"
          defaultValue={project?.categorie}
        ></input>
        <br></br>

        <label htmlFor="datum">datum:</label>
        <input id="datum" name="datum" defaultValue={project?.datum}></input>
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
