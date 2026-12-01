import Getprojects from "./paginas/projectenpagina";
import { useContext, useState } from "react";
import { createContext } from "react";
import Loginpagina from "./paginas/Loginpagina";
import { ingelogdAScontext } from "./context/Gebruikerscontext";
import Zoek from "./componenten/Zoek";

export const projectenlijstcontext = createContext();

function Home() {
  const { gebruiker } = useContext(ingelogdAScontext);

  const [resultaat, setResultaat] = useState("");

  function toonRol() {
    if (gebruiker === null) return "LOGIN!!!";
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

      <p>vndg we chille mense</p>

      <projectenlijstcontext.Provider value={setResultaat}>
        <Zoek />
      </projectenlijstcontext.Provider>

      <projectenlijstcontext.Provider value={resultaat}>
        <Getprojects />
      </projectenlijstcontext.Provider>
    </>
  );
}

export default Home;
