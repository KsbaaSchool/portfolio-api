import React, { useState } from "react";
import Zoek from "./Zoek";
import { useContext, createContext } from "react";
import Getblogposts from "../paginas/blogposts/blogpostspagina";

export const blogpostslijstcontext = createContext();

export default function ToonEnZoekblogposts() {
  const [resultaat, setResultaat] = useState("");

  return (
    <>
      <blogpostslijstcontext.Provider value={setResultaat}>
        <Zoek />
      </blogpostslijstcontext.Provider>

      <blogpostslijstcontext.Provider value={resultaat}>
        <Getblogposts />
      </blogpostslijstcontext.Provider>
    </>
  );
}
