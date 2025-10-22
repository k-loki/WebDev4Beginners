import "./Navbar.css"

function Navbar() {
    return(
        <nav className="Navbar">
            <a href="#">Home</a>    
            <a href="#">About</a>   
            <a href="#">Product</a> 
            <a href="#">Contact</a> 
            
            {/* todo: Login stuff */}
            {/* <div className="abc">
                <a href="#">Login</a>
                <a href="#">Register</a>
            </div> */}
        </nav>
    )
}

export default Navbar