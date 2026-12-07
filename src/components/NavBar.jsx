import {NavLink, useNavigate} from "react-router-dom";

function NavBar(){
    const navigate = useNavigate()

    function handleLogout() {
        localStorage.removeItem('accessToken')
        navigate('/login')
    }

    const isLoggedIn = !!localStorage.getItem('accessToken')

    return (
        <nav className="navbar navbar-expand navbar-dark bg-dark mb-3 px-3">
            <div className="container-fluid">
                <span className="navbar-brand">Course Scheduler</span>
                <ul className='navbar-nav ms-auto'>
                    <li className='nav-item'>
                        <NavLink className="nav-link" to="/">Home</NavLink>
                    </li>
                    <li className='nav-item'>
                        <NavLink className="nav-link" to="/about">About</NavLink>
                    </li>
                    <li className='nav-item'>
                        {isLoggedIn
                            ? <NavLink className="nav-link" to="/login" onClick={handleLogout}>Logout</NavLink>
                            : <NavLink className="nav-link" to="/login">Login</NavLink>
                        }
                    </li>
                    <li className='nav-item'>
                        <NavLink className="nav-link" to="/register">Register</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}
export default NavBar;