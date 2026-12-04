import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { haalblogpostById } from "../../api/blogpost";
import { useNavigate } from "react-router";
import { verwijderBlogpost } from "../../api/blogpost";

import { useContext } from "react";
import { ingelogdAScontext } from "../../context/Gebruikerscontext";
export default function BlogpostDetails() {
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const navigate = useNavigate();

  const [errormessage, setErrormessage] = useState("");

  const [blogpost, setblogpost] = useState({});
  const { gebruiker } = useContext(ingelogdAScontext);

  let isAdminOfEditor = false;
  if (
    gebruiker?.usersrol.includes("Admin") ||
    gebruiker?.usersrol.includes("Editor")
  ) {
    isAdminOfEditor = true;
  }
  useEffect(() => {
    let genegeerd = false;
    async function haalById(id) {
      try {
        const blogpost = await haalblogpostById(id);
        if (blogpost.ok) {
          const blogpostje = await blogpost.json();

          if (!genegeerd) setblogpost(blogpostje);
        } else {
          setErrormessage("Geen blogpost gevonden!");
        }
      } catch (error) {
        console.log(error + " DAAROM WERKT NIET");
        setErrormessage("kon geen blogpost ophalen");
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

      {/* {Blogpost && <></>} */}
      <h1>Blogpost details:</h1>
      <p>dit zijn Blogpost details:</p>
      {blogpost.titel && <p>titel: {blogpost.titel} </p>}
      {blogpost.inhoud && <p>inhoud: {blogpost.inhoud} </p>}
      {blogpost.publicatiedatum && (
        <p>publicatieDatum: {blogpost.publicatieDatum} </p>
      )}

      <h2>{errormessage}</h2>

      <br></br>
      <br></br>

      {isAdminOfEditor && (
        <>
          <button
            onClick={() => {
              navigate("updateBlogpost");
            }}
          >
            Wijzig Blogpost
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
                  const antwoord = await verwijderBlogpost(id);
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
            Verwijder Blogpost
          </button>{" "}
        </>
      )}
    </div>
  );
}
