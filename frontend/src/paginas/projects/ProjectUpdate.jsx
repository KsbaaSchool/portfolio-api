import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { haalprojectById, updateProject } from "../../api/projects";
import ProjectLabels from "./ProjectLabels";
export default function ProjectUpdate() {
  const [melding, setmelding] = useState("");
  const [project, setproject] = useState();

  const { id } = useParams();
  useEffect(() => {
    let genegeerd = false;
    async function haalProjectsOp() {
      try {
        const antwoord = await haalprojectById(id);

        const project = await antwoord.json();
        if (!genegeerd) {
          setproject(project);
        }

        if (!antwoord.ok) {
          setmelding("kon geen project vinden");
        }
      } catch (error) {
        setmelding("kon geen verbinding maken met de server " + error.message);
      }
    }

    haalProjectsOp();

    return () => {
      genegeerd = true;
    };
  }, [id]);

  async function updateproject(e) {
    e.preventDefault();

    const form = e.target;
    const formdata = new FormData(form);

    const titel = formdata.get("titel");
    const beschrijving = formdata.get("beschrijving");
    const categorie = formdata.get("categorie");
    const datum = formdata.get("datum");
    const githuburl = formdata.get("githuburl");

    try {
      const antwoord = await updateProject(
        id,
        titel,
        beschrijving,
        categorie,
        githuburl,
        datum,
      );

      if (antwoord.ok) {
        console.log(await antwoord.json());
        setmelding("succesvol geupdate");
      } else if (antwoord.status === 401) {
        setmelding(antwoord.status + ": Je moet inloggen!");
      } else if (antwoord.status === 403) {
        setmelding(antwoord.status + ": Je mag niet, inloggen!");
      }
    } catch (error) {
      setmelding("kan niet fetchen: " + error.message);
    }
  }

  return (
    <div>
      <label>De project ID:</label>
      <br></br>
      <input name="id" value={id} readOnly></input>
      <br></br>
      <ProjectLabels
        melding={melding}
        methodProject={updateproject}
        project={project}
      />
    </div>
  );
}
