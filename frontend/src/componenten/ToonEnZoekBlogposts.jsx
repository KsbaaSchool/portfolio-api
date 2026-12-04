import React, { useState } from "react";
import Zoek from "./Zoek";
import { useContext, createContext } from "react";
import BlogpostsPagina from "../paginas/blogposts/BlogpostsPagina";

export const BlogpostsLijstContext = createContext();

export default function ToonEnZoekBlogposts() {
  const [resultaat, setResultaat] = useState("");

  return (
    <>
      <Zoek setResultaat={setResultaat} />

      <BlogpostsLijstContext.Provider value={resultaat}>
        <BlogpostsPagina />
      </BlogpostsLijstContext.Provider>
    </>
  );
}
