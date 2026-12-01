import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { haalblogpostById } from "../../api/blogpost";

export default function BlogpostDetails() {
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const [errormessage, setErrormessage] = useState("");

  const [blogpost, setblogpost] = useState({});

  async function haalById(id) {
    try {
      const blogpost = await haalblogpostById(id);
      if (blogpost.ok) {
        const blogpostje = await blogpost.json();

        setblogpost(blogpostje);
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
  useEffect(() => {
    let genegeerd = false;
    if (!genegeerd) haalById(id);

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
      {blogpost.inhoud && <p>inhoud: {blogpost.inhoud} </p>}
      <h2>{errormessage}</h2>
    </div>
  );
}
