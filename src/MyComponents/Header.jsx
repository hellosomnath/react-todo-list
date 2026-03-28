import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'


export default function Header(props) {
    const [curUrl, setCurUrl] = useState("/");
    return (
        <>
            <nav className="navbar navbar-expand navbar-dark bg-dark" aria-label="Eleventh navbar example">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">{props.title}</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsExample09" aria-controls="navbarsExample09" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarsExample09">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className={curUrl === '/' ? "nav-link active" : "nav-link"} aria-current="page" to="/" onClick={() => setCurUrl("/")}>Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={curUrl === '/about' ? "nav-link active" : "nav-link"} to="/about" onClick={() => setCurUrl("/about")}>About</Link>
                            </li>
                        </ul>
                        {/* <form role="search">
                            <input className="form-control" type="search" placeholder="Search" aria-label="Search" />
                        </form> */}
                    </div>
                </div>
            </nav>
        </>
    )
}


Header.propTypes = {
    title: PropTypes.string
}