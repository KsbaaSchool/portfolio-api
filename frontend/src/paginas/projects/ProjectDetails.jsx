import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { haalprojectById } from "../../api/projects";
import { useNavigate } from "react-router";
import { verwijderProject } from "../../api/projects";
import { useContext } from "react";
import { ingelogdAScontext } from "../../context/Gebruikerscontext";

export default function ProjectDetails() {
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();
  const [errormessage, setErrormessage] = useState("");
  const { gebruiker } = useContext(ingelogdAScontext);

  let isAdminOfEditor = false;
  if (
    gebruiker?.usersrol.includes("Admin") ||
    gebruiker?.usersrol.includes("Editor")
  ) {
    isAdminOfEditor = true;
  }
  const [project, setproject] = useState({});

  useEffect(() => {
    let genegeerd = false;

    async function haalById(id) {
      try {
        const project = await haalprojectById(id);
        if (project.ok) {
          const projectje = await project.json();

          if (!genegeerd) setproject(projectje);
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

    haalById(id);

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
      {project.titel && <p>Titel: {project.titel} </p>}
      {project.beschrijving && <p>beschrijving: {project.beschrijving} </p>}
      {project.Categorie && <p>Categorie: {project.Categorie} </p>}
      {project.Datum && <p>Datum: {project.Datum} </p>}
      {project.gitHubUrl && <p>link: {project.gitHubUrl} </p>}

      <h2>{errormessage}</h2>
      <br></br>
      {isAdminOfEditor && (
        <>
          <button
            onClick={() => {
              navigate("updateProject");
            }}
          >
            Wijzig Project
          </button>
          <br></br>
          <button
            onClick={async () => {
              if (
                confirm(
                  "weet je 100% zeker dat je dit Blogpost wilt verwijderen??!",
                )
              ) {
                try {
                  const antwoord = await verwijderProject(id);
                  if (antwoord.ok) {
                    navigate("/");
                  } else if (antwoord.status === 401) {
                    setErrormessage("je moet inloggen");
                  } else if (antwoord.status === 403) {
                    setErrormessage("je mag niet verwijderen");
                  }
                } catch (error) {
                  setErrormessage(error.message);
                }
              }
            }}
          >
            Verwijder Project
          </button>
        </>
      )}
    </div>
  );
}
