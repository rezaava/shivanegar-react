import React from "react";
import { Link } from "react-router-dom";

class Nav extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            isLoggedIn: localStorage.getItem("token") !== null,
            scrolled: false,
            services: null
        };
    }

    handleScroll = () => {
        const isScrolled = window.scrollY > 40;

        if (isScrolled !== this.state.scrolled) {
            this.setState({
                scrolled: isScrolled,
            });
        }
    };

    componentDidMount() {
        window.addEventListener("scroll", this.handleScroll);
            fetch("http://reactapp.shivanegar.ir/api/nav")
            .then(res => res.json())
            .then(json => {
                this.setState({
                    services: json.services,
                });
            })
            .catch(err => {
                console.log(err);
                this.setState({ loading: false });
            });
    }

    componentWillUnmount() {
        window.removeEventListener("scroll", this.handleScroll);
    }

    render() {
        return (
            <>
                <nav
                    id="nav-overlay"
                    className={`navbar navbar-expand-lg navbar-light nav-glass ${
                        this.state.scrolled ? "nav-scrolled" : ""
                    }`}
                >
                    <div className="container">

                        <Link className="navbar-brand" to="/">
                            <img
                                src="/img/shivanegar.png"
                                className="nav-logo"
                                alt=""
                            />
                        </Link>

                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarNav"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div
                            className="collapse navbar-collapse justify-content-between align-items-center text-center"
                            id="navbarNav"
                        >

                            <ul className="navbar-nav align-items-lg-center">

                                <li className="nav-item">
                                    <Link to="/" className="nav-link">
                                        صفحه اصلی
                                    </Link>
                                </li>

                                <li className="nav-item dropdown">
                                    <a
                                        className="nav-link dropdown-toggle"
                                        href="#"
                                        data-bs-toggle="dropdown"
                                    >
                                        محصولات
                                    </a>

                                    <ul className="dropdown-menu">
                                        {this.state.services &&
                                            this.state.services.map((service, index) => (
                                                <React.Fragment key={service.id}>
                                                    <li>
                                                        <Link
                                                            className="dropdown-item d-flex align-items-center justify-content-between"
                                                            to={`/service/${service.id}`}
                                                        >
                                                            <span>{service.name}</span>

                                                            {service.status == 2 && (
                                                                <>
                                                                    (به زودی)
                                                                </>
                                                            )}
                                                        </Link>
                                                    </li>

                                                    {index === 0 && <li><hr className="dropdown-divider" /></li>}
                                                </React.Fragment>
                                            ))}
                                    </ul>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/#pricing">
                                        قیمت‌ها
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/aboutus">
                                        درباره ما
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link to="/contact" className="nav-link">
                                        تماس با ما
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <a
                                        href="http://shivanegar.ir/parsaNegar.exe"
                                        className="btn btn-primary d-flex align-items-center rounded-pill"
                                        download
                                    >
                                        <i className="fas fa-download me-2"></i>
                                        دانلود افزونه
                                    </a>
                                </li>
                            </ul>

                            <div className="d-flex align-items-center justify-content-center justify-content-lg-start">
                                {this.state.isLoggedIn ? (
                                    <Link
                                        to="/panel"
                                        className="btn btn-primary me-2"
                                    >
                                        پروفایل
                                    </Link>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="btn btn-success"
                                    >
                                        <i className="fas fa-sign-in-alt me-2"></i>
                                        ورود / ثبت نام
                                    </Link>
                                )}
                            </div>

                        </div>
                    </div>
                </nav>
            </>
        );
    }
}

export default Nav;
