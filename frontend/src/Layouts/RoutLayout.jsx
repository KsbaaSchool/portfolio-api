import { NavLink, Outlet } from "react-router";
import React, { createContext, useContext, useState } from "react";
import { ingelogdAScontext } from "../context/Gebruikerscontext";
import loguit from "../api/account";

export default function RoutLayout() {
  const { gebruiker, setgebruiker } = useContext(ingelogdAScontext);

  return (
    <div className="root-layout">
      <header>
        <nav>
          <h1>welkom allen hiero navigeer:</h1>
          <NavLink to="/">Homepje </NavLink>
          {!gebruiker && <NavLink to="loginpagina">Login</NavLink>}

          <NavLink to="/maakproject"> Maak Project Aan</NavLink>
          <NavLink to="/maakBlogpost"> maak Blogposts aan</NavLink>
          {gebruiker && (
            <button
              onClick={() => {
                loguit();
                setgebruiker(null);
              }}
            >
              LOG UIT
            </button>
          )}
          {!gebruiker && (
            <>
              <p>nog geen account?: </p>
              <NavLink to="register">registreer hier!</NavLink>
            </>
          )}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
