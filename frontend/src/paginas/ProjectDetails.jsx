import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { haalprojectById } from "../api/projects";

export default function ProjectDetails() {
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const [errormessage, setErrormessage] = useState("");

  const [project, setproject] = useState({});

  async function haalById(id, setproject) {
    try {
      const project = await haalprojectById(id);
      if (project.ok) {
        const projectje = await project.json();

        setproject(projectje);
      } else {
        setErrormessage("Geen Project gevonden!");
      }
    } catch (error) {
      console.log(error + " DAAROM WERKT NIET");
      setErrormessage("kon geen project ophalen");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let genegeerd = false;
    if (!genegeerd) haalById(id, setproject);

    return () => {
      genegeerd = true;
    };
  }, [id]);

  return (
    <div>
      {loading && <h1 style={{ fontSize: 50 }}>AAN HET LADEN......</h1>}

      {/* {project && <></>} */}
      <h1>project details:</h1>
      <p>dit zijn projectdetails:</p>
      {project.gitHubUrl && <p>link: {project.gitHubUrl} </p>}
      <h2>{errormessage}</h2>
    </div>
  );
}
