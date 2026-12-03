import React, { useState } from "react";
import Zoek from "./Zoek";
import { useContext, createContext } from "react";
import Getprojects from "../paginas/projects/Projectenpagina";

export const projectenlijstcontext = createContext();

export default function ToonEnZoekProjecten() {
  const [resultaat, setResultaat] = useState("");

  return (
    <>
      <projectenlijstcontext.Provider>
        <Zoek setResultaat={setResultaat} />
      </projectenlijstcontext.Provider>

      <projectenlijstcontext.Provider value={resultaat}>
        <Getprojects />
      </projectenlijstcontext.Provider>
    </>
  );
}
