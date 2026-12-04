import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { blogpostslijstcontext } from "../../componenten/ToonEnZoekBlogposts";
import { ingelogdAScontext } from "../../context/Gebruikerscontext";
import haalblogpostsop from "../../api/blogpost";

function Getblogposts() {
  const [blogposts, setblogposts] = useState([]);
  const [errormessage, setErrormessage] = useState("");
  const [loading, setloading] = useState(true);

  const opgezocht = useContext(blogpostslijstcontext);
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
        let jsonlijstje = await haalblogpostsop();

        if (jsonlijstje && jsonlijstje.length > 0) {
          setblogposts(jsonlijstje);
        } else {
          setErrormessage("Geen Blogpost gevonden!");
        }
      } catch (fout) {
        console.log("blogpost fetch WERKT NIET MAN BRO");
        setErrormessage("Geen Blogpost gevonden!");
      } finally {
        setloading(false);
      }
    }

    haaldereposop();
  }, []);

  const toonDezeBlogposts = blogposts.filter((blogpost) =>
    blogpost.titel.toLowerCase().includes(opgezocht.toLowerCase()),
  );

  const blogpostsasList = toonDezeBlogposts.map((blogpost) => (
    <li key={blogpost.id}>
      <Link to={`blogpostdetails/${blogpost.id}`}>
        <b>{blogpost.titel}</b>: &nbsp; {blogpost.id}
      </Link>
    </li>
  ));

  return (
    <>
      {loading && <h1 style={{ fontSize: 50 }}>AAN HET LADEN......</h1>}

      <h1>{errormessage}</h1>

      <ul>{blogpostsasList}</ul>
      {bestaatgebruiker() && magVerwijderen() && (
        <button>VerwijderALLES</button>
      )}
    </>
  );
}

export default Getblogposts;
