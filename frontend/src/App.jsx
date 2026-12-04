import {
  createBrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  createRoutesFromElements,
  RouterProvider,
} from "react-router";
import Home from "./Home";
import RootLayout from "./layouts/RootLayout";
import ProjectDetails from "./paginas/projects/ProjectDetails";
import { createContext, useContext, useEffect, useState } from "react";
import { IngelogdAlsContext } from "./context/GebruikersContext";
import Register from "./paginas/account/Register";
import LoginPagina from "./paginas/account/LoginPagina";
import NietsGevonden from "./paginas/NietsGevonden";
import { checkAccount } from "./api/account";
import BlogpostDetails from "./paginas/blogposts/BlogpostDetails";
import MaakProject from "./paginas/projects/MaakProject";
import MaakBlogpost from "./paginas/blogposts/MaakBlogpost";
import BlogpostUpdate from "./paginas/blogposts/BlogpostUpdate";
import ProjectUpdate from "./paginas/projects/ProjectUpdate";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Home />} />

      <Route path="register" element={<Register />} />

      <Route path="loginpagina" element={<LoginPagina />} />

      <Route path="maakProject" element={<MaakProject />} />

      <Route path="maakBlogpost" element={<MaakBlogpost />} />

      <Route
        path="blogpostdetails/:id/updateBlogpost"
        element={<BlogpostUpdate />}
      />

      <Route
        path="projectdetails/:id/updateProject"
        element={<ProjectUpdate />}
      />
      <Route path="projectdetails/:id" element={<ProjectDetails />} />

      <Route path="blogpostdetails/:id" element={<BlogpostDetails />} />

      <Route path="*" element={<NietsGevonden />} />
    </Route>,
  ),
);

function App() {
  const [gebruiker, setGebruiker] = useState(null);

  //
  async function checkDitAccount() {
    try {
      const antwoord = await checkAccount();

      if (antwoord.ok) {
        const gebruikerEnRollen = await antwoord.json();

        setGebruiker(gebruikerEnRollen);
      } else {
        console.log(
          "geen gebruiker gevonden, je moet inloggen of een account maken ",
        );
      }
    } catch (error) {
      console.log("kan niet account fetchen door " + error);
    }
  }

  useEffect(() => {
    checkDitAccount();
  }, []);

  return (
    <IngelogdAlsContext.Provider
      value={{ gebruiker, setGebruiker, checkDitAccount }}
    >
      <RouterProvider router={router} />
    </IngelogdAlsContext.Provider>
  );
}

export default App;
