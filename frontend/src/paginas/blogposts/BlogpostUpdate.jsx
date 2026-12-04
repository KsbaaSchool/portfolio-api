import React, { useEffect, useState } from "react";
import { updateBlogpost, haalBlogpostById } from "../../api/blogpost";
import BlogpostLabels from "./BlogpostLabels";
import { useParams } from "react-router";

export default function BlogpostUpdate() {
  const [melding, setMelding] = useState("");
  const [blogpost, setBlogpost] = useState();

  const { id } = useParams();
  useEffect(() => {
    let genegeerd = false;
    async function haalBlogpostsOp() {
      try {
        const antwoord = await haalBlogpostById(id);

        const blogpost = await antwoord.json();
        if (!genegeerd) {
          setBlogpost(blogpost);
        }

        if (!antwoord.ok) {
          setMelding("kon geen blogpost vinden");
        }
      } catch (error) {
        setMelding("kon geen verbinding maken met de server " + error.message);
      }
    }

    haalBlogpostsOp();

    return () => {
      genegeerd = true;
    };
  }, [id]);

  async function wijzigBlogpost(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    const titel = formData.get("titel");
    const inhoud = formData.get("inhoud");
    const publicatieDatum = formData.get("publicatieDatum");

    try {
      const antwoord = await updateBlogpost(id, titel, inhoud, publicatieDatum);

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
      <label>De blogpost ID:</label>
      <br></br>
      <input name="id" value={id} readOnly></input>
      <br></br>
      <BlogpostLabels
        melding={melding}
        methodBlogpost={wijzigBlogpost}
        blogpost={blogpost}
      />
    </div>
  );
}
