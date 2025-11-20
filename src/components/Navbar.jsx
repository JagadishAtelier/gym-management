import { ChevronDown } from 'lucide-react'
import React from 'react'
import { Button } from './ui/button'
import logo from '../assets/NavLogo.svg'
function Navbar() {
    return (
        <div data-animation="default" className="navbar w-nav" data-easing2="ease-in-quart" data-easing="ease-out-quart"
            data-collapse="medium" data-w-id="274753d8-cf86-6bfe-e514-d98c4dec5415" role="banner" data-no-scroll="1"
            data-duration="400" data-doc-height="1">
            <div className="w-layout-blockcontainer global-container w-container">
                <div className="navbar-wrapper">
                    <div className="navbar-left"><a aria-label="Liftline" href="index.html" aria-current="page"
                        className="navbar-brand w-nav-brand w--current">
                        <img src={logo}
                            loading="lazy" width="124" height="32" alt="Liftline" className="navbar-logo" /></a></div>
                    <nav role="navigation" className="navbar-center w-nav-menu">
                        <ul role="list" className="nav-menu w-list-unstyled">
                            <li className="nav-menu-item"><a href="#section-about" className="nav-link">About</a></li>
                            <li clasNames="nav-menu-item"><a href="#section-classes" className="nav-link">Classes</a></li>
                            <li className="nav-menu-item"><a href="#section-pricing" className="nav-link">Pricing</a></li>
                            <li className="nav-menu-item"><a href="#section-locations" className="nav-link">Locations</a></li>
                            <li className="nav-menu-item">
                                <div className="nav-button-wrapper mobile"><a href="#" className="button w-inline-block">
                                    <div className="button-inner">
                                        <div className="button-text">Lorem Ipsum</div>
                                    </div>
                                </a></div>
                            </li>
                            <li className="nav-menu-item hide-lg">
                                <div className="nav-button-wrapper"><a href="#" className="button w-inline-block">
                                    <div className="button-inner">
                                        <div className="button-text">Login</div>
                                    </div>
                                </a></div>
                            </li>
                        </ul>
                    </nav>
                    <div className="navbar-right">
                        <div className="nav-button-wrapper hide-sm"><a href="#section-contact" className="button w-inline-block">
                            <div className="button-inner">
                                <div className="button-text">Join Today</div>
                            </div>
                        </a></div>
                    </div>
                    <div className="navbar-menu-button w-nav-button"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
                        viewBox="0 0 24 24" fill="none" app="ikonik" className="line-icon">
                        <path
                            d="M1.04346 5.73927H22.9565C23.5328 5.73927 24 5.2721 24 4.69581C24 4.11951 23.5328 3.65234 22.9565 3.65234H1.04346C0.467168 3.65234 0 4.11951 0 4.69581C0 5.2721 0.467168 5.73927 1.04346 5.73927Z"
                            fill="currentColor" app="ikonik" className="line-icon-top"></path>
                        <path
                            d="M22.9565 10.957H1.04346C0.467168 10.957 0 11.4242 0 12.0005C0 12.5768 0.467168 13.044 1.04346 13.044H22.9565C23.5328 13.044 24 12.5768 24 12.0005C24 11.4242 23.5328 10.957 22.9565 10.957Z"
                            fill="currentColor" app="ikonik" className="line-icon-center"></path>
                        <path
                            d="M22.9565 18.2607H1.04346C0.467168 18.2607 0 18.728 0 19.3043C0 19.8806 0.467168 20.3477 1.04346 20.3477H22.9565C23.5328 20.3477 24 19.8806 24 19.3043C24 18.728 23.5328 18.2607 22.9565 18.2607Z"
                            fill="currentColor" app="ikonik" className="line-icon-bottom"></path>
                    </svg></div>
                </div>
            </div>
            <div className="navbar-overlay"></div>
        </div>
    )
}

export default Navbar