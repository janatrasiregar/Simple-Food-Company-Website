import { createBrowserRouter,RouterProvider } from "react-router";
import Navbar from "./Components/Navbar.jsx";
import Carousel from "./Components/Carousel.jsx";
import {slides} from "./CarouselData.json";
import Aboutus from "./Components/Aboutus.jsx";
import OurGoals from "./Components/OurGoals.jsx";
import MenuCards from "./Components/MenuCards.jsx";
import ContactPerson from "./Components/ContactPerson.jsx";
import Footer from "./Components/Footer.jsx";
import AboutusPage from "./Components/AboutusPage.jsx";
import MenuPage from "./Components/MenuPage.jsx";
import ContactPersonPage from "./Components/ContactPersonPage.jsx";

const Home = () => <><Carousel data={slides}/><Aboutus/><OurGoals/><MenuCards/><ContactPerson/><Footer/></>
const About = () => <><AboutusPage/><Footer/></>
const Menu = () => <><MenuPage/><Footer/></>
const Contact = () => <><ContactPersonPage/><Footer/></>

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar/>,
    children: [
      {
        index: true,
        element: <Home/>,
      },
      {
        path: "about",
        element: <About/>,
      },
      {
        path: "menu",
        element: <Menu/>,
      },
      {
        path: "contact",
        element: <Contact/>,
      }
    ]
  }
])

export default function App() {
  return <RouterProvider router={router} />;
}