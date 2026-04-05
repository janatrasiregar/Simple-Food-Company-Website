import Navbar from "./Components/Navbar.jsx";
import Carousel from "./Components/Carousel.jsx";
import {slides} from "./CarouselData.json";
import Aboutus from "./Components/Aboutus.jsx";
import OurGoals from "./Components/OurGoals.jsx";
import MenuCards from "./Components/MenuCards.jsx";
import ContactPerson from "./Components/ContactPerson.jsx";
import Footer from "./Components/Footer.jsx";

function App() {
  return(<>
    <Navbar/>
    <Carousel data={slides}/>
    <Aboutus/>
    <OurGoals/>
    <MenuCards/>
    <ContactPerson/>
    <Footer/>
    </>)
}

export default App;