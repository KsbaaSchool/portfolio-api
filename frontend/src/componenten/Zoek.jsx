import React, { useContext, useState } from "react";

function Zoek({ setResultaat }) {
  // const updateResultaat = (e) => {e.preventDefault();
  // setResultaat(e.target.zoekbalk.value )}

  return (
    <>
      <form className="zoekbalk">
        <input
          name="zoekbalk"
          className="inputvalue"
          placeholder="typ iets"
          onChange={(e) => setResultaat(e.target.value)}
        />
      </form>
    </>
  );
}

export default Zoek;
