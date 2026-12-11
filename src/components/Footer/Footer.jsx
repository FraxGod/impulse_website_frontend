import React from 'react'
import { Link } from 'react-router-dom'
import './footer.css'

const Footer = () => {
    return (
        <footer className="footer_content_section">
            <div className="container-fluid footer_contain">
                <div className="row footer-row mx-0">
                    <div className="col-lg-4 col-xl-4">
                        <div className="footer_content">
                            <img src={new URL("../../assets/images/footer_Logo.webp", import.meta.url)} />
                            <p>
                                A DAO-governed decentralized crowdfunding platform for launching the next generation of projects, built on Frax Finance infrastructure.
                            </p>

                        </div>
                    </div>
                    <div className="col-lg-8 col-xl-7 services_content">

                        <div className="services">
                            <h3>Platform</h3>
                            <li>
                                <Link to="/funding" href="">
                                    Funding
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard">Dashboard</Link>
                            </li>
                            <li>
                                <Link to="/governance">Governance</Link>
                            </li>
                            <li>
                                <Link to="/projects">Projects</Link>
                            </li>
                        </div>
                        <div className="services">
                            <h3>Resources</h3>
                            <li>
                                <Link to="/research">Research</Link>
                            </li>
                            <li>
                                <Link to="/documents">Documents</Link>
                            </li>
                            <li>
                                <Link to="">Smart Contract</Link>
                            </li>
                            <li>
                                <Link to="">Audit</Link>
                            </li>
                        </div>
                        <div className="services">
                            <h3>Support</h3>
                            <li>
                                <Link to="/support">Support</Link>
                            </li>
                            <li>
                                <Link to="">Terms of Service</Link>
                            </li>
                            <li>
                                <Link to="">Privacy policy</Link>
                            </li>
                            <li>
                                <Link to="">Risk Discloser</Link>
                            </li>
                        </div>
                        <div className="services">
                            <h3>Social</h3>
                            <div className="right-social-links">
                                <a
                                    target="_blank"
                                >
                                    <img src={new URL("../../assets/images/twitter_icon.webp", import.meta.url)} />

                                </a>
                                <a
                                    target="_blank"
                                >
                                    <img src={new URL("../../assets/images/git_icon.webp", import.meta.url)} />

                                </a>
                                <a
                                    target="_blank"
                                >
                                    <img src={new URL("../../assets/images/facebook_icon.webp", import.meta.url)} />

                                </a>
                                <a
                                    target="_blank"
                                >
                                    <img src={new URL("../../assets/images/linkedIn_icon.webp", import.meta.url)} />

                                </a>
                            </div>
                            <div>
                            </div>
                        </div>
                    </div>
                    <div className="social-links">
                        <div className="copyrights">
                            © 2025 Crowdfunding DAO. Delaware Legal Vehicle. Not for PII or sensitive data.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer