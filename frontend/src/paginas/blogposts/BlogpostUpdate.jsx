import React, { useEffect, useState } from "react";
import { updateBlogpost, haalblogpostById } from "../../api/blogpost";
import BlogpostLabels from "./BlogpostLabels";
import { useParams } from "react-router";

export default function BlogpostUpdate() {
  const [melding, setmelding] = useState("");
  const [blogpost, setBlogpost] = useState();

  const { id } = useParams();
  useEffect(() => {
    let genegeerd = false;
    async function haalBlogpostsOp() {
      try {
        const antwoord = await haalblogpostById(id);

        const blogpost = await antwoord.json();
        if (!genegeerd) {
          setBlogpost(blogpost);
        }

        if (!antwoord.ok) {
          setmelding("kon geen blogpost vinden");
        }
      } catch (error) {
        setmelding("kon geen verbinding maken met de server " + error.message);
      }
    }

    haalBlogpostsOp();

    return () => {
      genegeerd = true;
    };
  }, [id]);

  async function updateblogpost(e) {
    e.preventDefault();

    const form = e.target;
    const formdata = new FormData(form);

    const titel = formdata.get("titel");
    const inhoud = formdata.get("inhoud");
    const publicatiedatum = formdata.get("publicatiedatum");

    try {
      const antwoord = await updateBlogpost(id, titel, inhoud, publicatiedatum);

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
      <label>De blogpost ID:</label>
      <br></br>
      <input name="id" value={id} readOnly></input>
      <br></br>
      <BlogpostLabels
        melding={melding}
        methodBlogpost={updateblogpost}
        blogpost={blogpost}
      />
    </div>
  );
}
