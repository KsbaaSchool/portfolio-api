import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { BlogpostsLijstContext } from "../../componenten/ToonEnZoekBlogposts";
import { IngelogdAlsContext } from "../../context/GebruikersContext";
import haalBlogpostsOp from "../../api/blogpost";

function BlogpostsPagina() {
  const [blogposts, setBlogposts] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const opgezocht = useContext(BlogpostsLijstContext);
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
        let jsonLijstje = await haalBlogpostsOp();

        if (jsonLijstje && jsonLijstje.length > 0) {
          setBlogposts(jsonLijstje);
        } else {
          setErrorMessage("Geen Blogpost gevonden!");
        }
      } catch (fout) {
        console.log("blogpost fetch WERKT NIET MAN BRO");
        setErrorMessage("Geen Blogpost gevonden!");
      } finally {
        setLoading(false);
      }
    }

    haalLijstOp();
  }, []);

  const toonDezeBlogposts = blogposts.filter((blogpost) =>
    blogpost.titel.toLowerCase().includes(opgezocht.toLowerCase()),
  );

  const blogpostsAlsLijst = toonDezeBlogposts.map((blogpost) => (
    <li key={blogpost.id}>
      <Link to={`blogpostdetails/${blogpost.id}`}>
        <b>{blogpost.titel}</b>: &nbsp; {blogpost.id}
      </Link>
    </li>
  ));

  return (
    <>
      {loading && <h1 style={{ fontSize: 50 }}>AAN HET LADEN......</h1>}

      <h1>{errorMessage}</h1>

      <ul>{blogpostsAlsLijst}</ul>
      {bestaatGebruiker() && magVerwijderen() && (
        <button>VerwijderALLES</button>
      )}
    </>
  );
}

export default BlogpostsPagina;
