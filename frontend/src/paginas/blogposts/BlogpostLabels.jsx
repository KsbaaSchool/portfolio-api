import React from "react";

export default function BlogpostLabels({ methodBlogpost, melding, blogpost }) {
  return (
    <div>
      <form onSubmit={methodBlogpost}>
        <label htmlFor="titel">tik hier de titel van het blogpost:</label>
        <input id="titel" name="titel" defaultValue={blogpost?.titel}></input>
        <br></br>
        <label htmlFor="inhoud">de inhoud:</label>
        <input
          id="inhoud"
          name="inhoud"
          defaultValue={blogpost?.inhoud}
        ></input>
        <br></br>
        <label htmlFor="publicatiedatum">publicatiedatum:</label>
        <input
          id="publicatiedatum"
          name="publicatiedatum"
          defaultValue={blogpost?.publicatieDatum.slice(0, 10)}
        ></input>
        <br></br>

        <button> sumbit</button>

        <br></br>

        <b>
          <p>{melding}</p>
        </b>
      </form>
    </div>
  );
}
