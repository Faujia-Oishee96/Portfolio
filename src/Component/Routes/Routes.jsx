import { createBrowserRouter } from "react-router";
import Main from "../Layout/Main";
import Home from "../../Pages/Home";
import About from "../../Pages/About";
import Project from "../../Pages/Project";
import Contact from "../../Pages/Contact";


const router = createBrowserRouter([
   {
    path: "/",
   Component: Main,
    children: [
      { index: true, Component: Home},
      { path: "about", Component: About},
      { path: "project", Component: Project},
      { path: "contact", Component: Contact},
      
    ]
},
        
       
]);

export default router