import React, { useState } from "react";
import Zoek from "./Zoek";
import { useContext, createContext } from "react";
import ProjectenPagina from "../paginas/projects/ProjectenPagina";
export const ProjectenLijstContext = createContext();

export default function ToonEnZoekProjecten() {
  const [resultaat, setResultaat] = useState("");

  return (
    <>
      <Zoek setResultaat={setResultaat} />

      <ProjectenLijstContext.Provider value={resultaat}>
        <ProjectenPagina />
      </ProjectenLijstContext.Provider>
    </>
  );
}
