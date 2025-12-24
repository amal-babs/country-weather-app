import React from "react";
import { BiHeart, BiHome, BiMoon } from "react-icons/bi";
import { BsGlobe } from "react-icons/bs";
import { CiSun } from "react-icons/ci";
import { Link, useLocation } from "react-router-dom";

const Header = ({ isDark, toggleTheme }) => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <header
            className={`main-header fixed-top ${isDark ? "dark-header" : "light-header"
                }`}
        >
            <nav className="navbar navbar-expand-lg d-flex justify-content-between container-fluid px-3 px-md-5">
                {/* Logo */}
                <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
                    <div className="logo-icon d-flex align-items-center justify-content-center">
                        <BsGlobe size={20} />
                    </div>
                    <span className="logo-text">
                        LUXE<span>COUNTRY</span>
                    </span>
                </Link>

                {/* Menu */}
                <div className="d-flex align-items-center gap-4">
                    <ul className="navbar-nav flex-row gap-3 gap-md-4">
                        <li className="nav-item">
                            <Link
                                to="/"
                                className={`nav-link d-flex align-items-center gap-1 ${isActive("/") ? "active" : ""
                                    }`}
                            >
                                <BiHome size={16} />
                                <span className="d-none d-sm-inline">Home</span>
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/favorites"
                                className={`nav-link d-flex align-items-center gap-1 ${isActive("/favorites") ? "active" : ""
                                    }`}
                            >
                                <BiHeart size={16} />
                                <span className="d-none d-sm-inline">Favorites</span>
                            </Link>
                        </li>
                    </ul>

                    {/* Theme Toggle */}
                    <button
                        className="theme-btn"
                        onClick={toggleTheme}
                        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {isDark ? <CiSun size={18} /> : <BiMoon size={18} />}
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header;
