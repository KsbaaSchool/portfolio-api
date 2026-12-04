import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { ProjectenLijstContext } from "../../componenten/ToonEnZoekProjecten";
import { IngelogdAlsContext } from "../../context/GebruikersContext";
import haalProjectenOp from "../../api/projects";

function ProjectenPagina() {
  const [projects, setProjects] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const opgezocht = useContext(ProjectenLijstContext);
  const { gebruiker } = useContext(IngelogdAlsContext);

  function bestaatGebruiker() {
    if (gebruiker) return true;
    else false;
  }

  function magVerwijderen() {
    if (gebruiker.usersrol.includes("Editor")) return true;
    else if (gebruiker.usersrol.includes("Admin")) return true;
    else return false;
  }

  useEffect(() => {
    async function haalLijstOp() {
      try {
        let jsonLijstje = await haalProjectenOp();

        if (jsonLijstje && jsonLijstje.length > 0) {
          setProjects(jsonLijstje);
        } else {
          setErrorMessage("Geen Project gevonden!");
        }
      } catch (fout) {
        console.log("WERKT NIET MAN BRO");
        setErrorMessage("Geen Project gevonden!");
      } finally {
        setLoading(false);
      }
    }

    haalLijstOp();
  }, []);

  const toonDezeProjecten = projects.filter((project) =>
    project.titel.toLowerCase().includes(opgezocht.toLowerCase()),
  );

  const projectenAlsLijst = toonDezeProjecten.map((project) => (
    <li key={project.id}>
      <Link to={`projectdetails/${project.id}`}>
        <b>{project.titel}</b>: &nbsp; {project.id}
      </Link>
    </li>
  ));

  return (
    <>
      {loading && <h1 style={{ fontSize: 50 }}>AAN HET LADEN......</h1>}

      <h1>{errorMessage}</h1>

      <ul>{projectenAlsLijst}</ul>
    </>
  );
}

export default ProjectenPagina;
