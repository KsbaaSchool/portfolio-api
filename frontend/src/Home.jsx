import ProjectenPagina from "./paginas/projects/ProjectenPagina";
import { useContext, useState } from "react";
import { createContext } from "react";
import LoginPagina from "./paginas/account/LoginPagina";
import { IngelogdAlsContext } from "./context/GebruikersContext";
import Zoek from "./componenten/Zoek";
import ToonEnZoekProjecten from "./componenten/ToonEnZoekProjecten";
import ToonEnZoekBlogposts from "./componenten/ToonEnZoekBlogposts";

function Home() {
  const { gebruiker } = useContext(IngelogdAlsContext);

  function toonRol() {
    if (gebruiker === null) return "JE MOET INLOGGEN!";
    switch (true) {
      case gebruiker.usersrol.includes("Admin"):
        return "Admin";
      case gebruiker.usersrol.includes("Editor"):
        return "Editor";
      case gebruiker.usersrol.includes("Gast"):
        return gebruiker.email;
    }
    return "Onbekend Gebruiker";
  }

  return (
    <>
      <h1>hallo: {toonRol()}</h1>

      <p>Welkom op me react site</p>

      <h2>Projecten:</h2>
      <ToonEnZoekProjecten />

      <h2>Blogposts:</h2>
      <ToonEnZoekBlogposts />
    </>
  );
}

export default Home;
