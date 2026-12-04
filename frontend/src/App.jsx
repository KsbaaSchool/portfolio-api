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
import RoutLayout from "./Layouts/RoutLayout";
import ProjectDetails from "./paginas/projects/ProjectDetails";
import { createContext, useContext, useEffect, useState } from "react";
import { ingelogdAScontext } from "./context/Gebruikerscontext";
import Register from "./paginas/account/Register";
import Loginpagina from "./paginas/account/Loginpagina";
import Nietgevonden from "./paginas/nietsgevonden";
import { checkAccount } from "./api/account";
import BlogpostDetails from "./paginas/blogposts/BlogpostDetails";
import MaakProject from "./paginas/projects/MaakProject";
import MaakBlogpost from "./paginas/blogposts/MaakBlogpost";
import BlogpostUpdate from "./paginas/blogposts/BlogpostUpdate";
import ProjectUpdate from "./paginas/projects/ProjectUpdate";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RoutLayout />}>
      <Route index element={<Home />} />

      <Route path="register" element={<Register />} />

      <Route path="loginpagina" element={<Loginpagina />} />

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

      <Route path="*" element={<Nietgevonden />} />
    </Route>,
  ),
);

function App() {
  const [gebruiker, setgebruiker] = useState(null);

  //
  async function checkditAccount() {
    try {
      const antwoord = await checkAccount();

      if (antwoord.ok) {
        const gebruikerEnRols = await antwoord.json();

        setgebruiker(gebruikerEnRols);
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
    checkditAccount();
  }, []);

  return (
    <ingelogdAScontext.Provider
      value={{ gebruiker, setgebruiker, checkditAccount }}
    >
      <RouterProvider router={router} />
    </ingelogdAScontext.Provider>
  );
}

export default App;
