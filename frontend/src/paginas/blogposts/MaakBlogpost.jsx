import React, { useState } from "react";
import { maakBlogpost } from "../../api/blogpost";

import BlogpostLabels from "./BlogpostLabels";

export default function MaakBlogpost() {
  const [melding, setMelding] = useState("");

  async function postBlogpost(e) {
    e.preventDefault();
    const form = e.target;

    const formData = new FormData(form);

    try {
      const antwoord = await maakBlogpost(
        formData.get("titel"),
        formData.get("inhoud"),
        formData.get("publicatieDatum"),
      );

      if (antwoord.status === 403) {
        setMelding(antwoord.status + ": je mag dit niet doen");
      } else if (antwoord.status === 401) {
        setMelding(antwoord.status + " : Je bent niet ingelogd!");
      } else if (!antwoord.ok) {
        setMelding(
          antwoord.status +
            ": verkeerde waarde(s) ingetikt, waarschijnlijk de datum is fout, de datum moet zo: JJJJ-MM-DD",
        );
      } else {
        setMelding("gelukt! Blogpost is aangemaakt!");

        console.log(await antwoord.json());
      }
    } catch (error) {
      setMelding(error.message);
    }
  }

  return <BlogpostLabels melding={melding} methodBlogpost={postBlogpost} />;
}
