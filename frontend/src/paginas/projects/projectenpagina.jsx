import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { projectenlijstcontext } from "../../componenten/ToonEnZoekProjecten";
import { ingelogdAScontext } from "../../context/Gebruikerscontext";
import haalProjectenop from "../../api/projects";

function Getprojects() {
  const [projects, setprojects] = useState([]);
  const [errormessage, setErrormessage] = useState("");
  const [loading, setloading] = useState(true);

  const opgezocht = useContext(projectenlijstcontext);
  const { gebruiker } = useContext(ingelogdAScontext);

  function bestaatgebruiker() {
    if (gebruiker) return true;
    else false;
  }

  function magVerwijderen() {
    if (gebruiker.usersrol.includes("Editor")) return true;
    else if (gebruiker.usersrol.includes("Admin")) return true;
    else return false;
  }

  useEffect(() => {
    async function haaldereposop() {
      try {
        let jsonlijstje = await haalProjectenop();

        if (jsonlijstje && jsonlijstje.length > 0) {
          setprojects(jsonlijstje);
        } else {
          setErrormessage("Geen Project gevonden!");
        }
      } catch (fout) {
        console.log("WERKT NIET MAN BRO");
        setErrormessage("Geen Project gevonden!");
      } finally {
        setloading(false);
      }
    }

    haaldereposop();
  }, []);

  const toonDezeProjects = projects.filter((project) =>
    project.titel.toLowerCase().includes(opgezocht.toLowerCase()),
  );

  const projectsasList = toonDezeProjects.map((project) => (
    <li key={project.id}>
      <Link to={`projectdetails/${project.id}`}>
        <b>{project.titel}</b>: &nbsp; {project.id}
      </Link>
    </li>
  ));

  return (
    <>
      {loading && <h1 style={{ fontSize: 50 }}>AAN HET LADEN......</h1>}

      <ul>{projectsasList}</ul>
      {bestaatgebruiker() && magVerwijderen() && (
        <button>VerwijderALLES</button>
      )}
    </>
  );
}

export default Getprojects;
