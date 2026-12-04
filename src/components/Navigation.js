import React from "react";
import { Link } from "react-router-dom";

export const Navigation = () => {
    return (
        <nav>
            <ul>
                <li> Go to <Link to="/customers">Customers</Link></li>
                <li> Go to <Link to="/addresses">Addresses</Link></li>
                <li> Go to <Link to="/reworks">Reworks</Link></li>
                <li> Go to <Link to="/download">Download</Link></li>
            </ul>
        </nav>
    )
}