import Getprojects from "./paginas/projects/projectenpagina";
import { useContext, useState } from "react";
import { createContext } from "react";
import Loginpagina from "./paginas/account/Loginpagina";
import { ingelogdAScontext } from "./context/Gebruikerscontext";
import Zoek from "./componenten/Zoek";
import ToonEnZoekProjecten from "./componenten/ToonEnZoekProjecten";
import ToonEnZoekblogposts from "./componenten/ToonEnZoekBlogposts";

function Home() {
  const { gebruiker } = useContext(ingelogdAScontext);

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
      <ToonEnZoekblogposts />
    </>
  );
}

export default Home;
