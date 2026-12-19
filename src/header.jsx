import React from 'react'

function Header() {
    return (
        <header className="app-header">
            <div className="header_container">
                <div className="logo_row">
                    <h1 id='logo-title-id'>c<span id='logo-title-span-id'>anKurt</span></h1>
                </div>
                <div className="list_row">
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">CV</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
            </div>
        </header>
    )
}

export default Header