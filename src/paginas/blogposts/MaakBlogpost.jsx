import React, { useState } from "react";
import { maakBlogpost } from "../../api/blogpost";

import BlogpostLabels from "./BlogpostLabels";

export default function MaakBlogpost() {
  const [melding, setmelding] = useState("");

  async function postBlogpost(e) {
    e.preventDefault();
    const form = e.target;

    const formdata = new FormData(form);

    try {
      const antwoord = await maakBlogpost(
        formdata.get("titel"),
        formdata.get("inhoud"),
        formdata.get("publicatiedatum"),
      );

      if (antwoord.status === 403) {
        setmelding(antwoord.status + ": je mag dit niet doen");
      } else if (antwoord.status === 401) {
        setmelding(antwoord.status + " : Je bent niet ingelogd!");
      } else if (!antwoord.ok) {
        setmelding(
          antwoord.status +
            ": verkeerde waarde(s) ingetikt, waarschijnlijk de datum is fout, de datum moet zo: JJJJ-MM-DD",
        );
      } else {
        setmelding("gelukt! Blogpost is aangemaakt!");

        console.log(await antwoord.json());
      }
    } catch (error) {
      setmelding(error.message);
    }
  }

  return <BlogpostLabels melding={melding} methodBlogpost={postBlogpost} />;
}
