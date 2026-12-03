import React, { useState } from "react";
import Zoek from "./Zoek";
import { useContext, createContext } from "react";
import Getblogposts from "../paginas/blogposts/Blogpostspagina";

export const blogpostslijstcontext = createContext();

export default function ToonEnZoekblogposts() {
  const [resultaat, setResultaat] = useState("");

  return (
    <>
      <Zoek setResultaat={setResultaat} />

      <blogpostslijstcontext.Provider value={resultaat}>
        <Getblogposts />
      </blogpostslijstcontext.Provider>
    </>
  );
}
