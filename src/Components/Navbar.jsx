
export default function Navbar() { 

    return(<>
        <nav className="navbar">
            <img src="/RESTO.png" className="navbar-logo" id="navbar"></img>
            <ul>
                <li><a href="#aboutus">About</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </>)
};