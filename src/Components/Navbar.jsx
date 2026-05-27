import { Link, Outlet } from "react-router"

export default function Navbar() { 

    return(<>
        <nav className="navbar">
            <img src="/RESTO.png" className="navbar-logo" id="navbar"></img>
            <ul>
                <Link to="/"><li>Home</li></Link>
                <Link to="/about"><li>About</li></Link>
                <Link to="/menu"><li>Menu</li></Link>
                <Link to="/contact"><li>Contact</li></Link>
            </ul>
        </nav>

        <main>
            <Outlet/>
        </main>
    </>)
};