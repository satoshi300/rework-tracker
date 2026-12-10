import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navigation.css";

export const Navigation = () => {
    return (
        <nav className="navigation">
            <ul className="navigation__list">
                <li><NavLink activeClassName="navigation__link--active" to="/customers">Customers</NavLink></li>
                <li><NavLink activeClassName="navigation__link--active" to="/addresses">Addresses</NavLink></li>
                <li><NavLink activeClassName="navigation__link--active" to="/reworks">Reworks</NavLink></li>
                {/* <li><NavLink activeClassName="navigation__link--active" to="/download">Download</NavLink></li> */}
            </ul>
        </nav>
    )
}