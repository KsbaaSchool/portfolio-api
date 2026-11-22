import React, { useEffect, useState } from "react";
import { Link } from "react-router";

function Getprojects(props) {
  const [projects, setprojects] = useState([]);

  async function haalreposop() {
  
  try {
    const antwoord = await fetch(
      "/Projects",
    );
    const jsonlijstje = await antwoord.json();

    if (jsonlijstje && jsonlijstje.length > 0)
    { setprojects(jsonlijstje); }
else { setprojects(projectsnep); }
  } catch (fout)
{console.log("WERKT NIET MAN BRO")}

setprojects(projectsnep);
  } 

  useEffect(() => {
   haalreposop();
  }, []);

  
  const projectsnep = [
    {
        id: 1,
        titel: "Website maken",
        beschrijving: "Een website bouwen met HTML, CSS en JavaScript."
    },
    {
        id: 2,
        titel: "Webshop",
        beschrijving: "Een online winkel maken waar gebruikers producten kunnen kopen."
    },
    {
        id: 3,
        titel: "Portfolio",
        beschrijving: "Een persoonlijke website maken om projecten te laten zien."
    },
    {
        id: 4,
        titel: "Sportapp",
        beschrijving: "Een app maken waarin gebruikers hun trainingen kunnen bijhouden."
    }
];



  const toonDezeProjects = projects.filter((project) =>
    project.titel.toLowerCase().includes(props.opgezocht.toLowerCase()),
  );

  const projectsasList = toonDezeProjects.map((project) => (
    <li key={project.id}>
          <Link to={`/fam/docent/${project.id}`}> 
          
                <b>{project.titel}</b>: &nbsp; {project.id}

          </Link>

    </li>
  ));

  return (
    <>
      <ul>{projectsasList}</ul>
    </>
  );
}

export default Getprojects;
