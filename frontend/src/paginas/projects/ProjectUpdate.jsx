import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { haalProjectById, updateProject } from "../../api/projects";
import ProjectLabels from "./ProjectLabels";
export default function ProjectUpdate() {
  const [melding, setMelding] = useState("");
  const [project, setProject] = useState();

  const { id } = useParams();
  useEffect(() => {
    let genegeerd = false;
    async function haalProjectOp() {
      try {
        const antwoord = await haalProjectById(id);

        const project = await antwoord.json();
        if (!genegeerd) {
          setProject(project);
        }

        if (!antwoord.ok) {
          setMelding("kon geen project vinden");
        }
      } catch (error) {
        setMelding("kon geen verbinding maken met de server " + error.message);
      }
    }

    haalProjectOp();

    return () => {
      genegeerd = true;
    };
  }, [id]);

  async function wijzigProject(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    const titel = formData.get("titel");
    const beschrijving = formData.get("beschrijving");
    const categorie = formData.get("categorie");
    const datum = formData.get("datum");
    const gitHubUrl = formData.get("gitHubUrl");

    try {
      const antwoord = await updateProject(
        id,
        titel,
        beschrijving,
        categorie,
        gitHubUrl,
        datum,
      );

      if (antwoord.ok) {
        console.log(await antwoord.json());
        setMelding("succesvol geupdate");
      } else if (antwoord.status === 401) {
        setMelding(antwoord.status + ": Je moet inloggen!");
      } else if (antwoord.status === 403) {
        setMelding(antwoord.status + ": Je mag niet, inloggen!");
      }
    } catch (error) {
      setMelding("kan niet fetchen: " + error.message);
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
        methodProject={wijzigProject}
        project={project}
      />
    </div>
  );
}
