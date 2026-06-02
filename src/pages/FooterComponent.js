import React from "react";
import { Link } from "react-router-dom";

class Fotter extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            setting: null,
            loading: true
        };
    }

    componentDidMount() {

        fetch("http://reactapp.shivanegar.ir/api/fotter")
            .then(res => res.json())
            .then(data => {
                this.setState({
                    setting: data.setting,
                    loading: false
                });
            })
            .catch(() => {
                this.setState({ loading: false });
            });
    }

    render() {

        const { setting } = this.state;

        if (!setting) return null;

        return (
            <footer className="py-5 bg-dark text-light" id="contact">
                <div className="container">
                    <div className="row">

                        {/* Brand */}
                        <div className="col-lg-4 mb-4 mb-lg-0">
                            <h4 className="mb-4">
                                <i className="fas me-2"></i>
                                شیوانگار
                            </h4>

                            <p>{setting.text}</p>

                            <div className="social-icons mt-4 d-flex gap-3">

                                <a href={setting.id_telegram} target="_blank" rel="noopener noreferrer">
                                    <i className="fab fa-telegram"></i>
                                </a>

                                <a href={setting.id_insta} target="_blank" rel="noopener noreferrer">
                                    <i className="fab fa-instagram"></i>
                                </a>

                                <a href={setting.id_bale} target="_blank" rel="noopener noreferrer">
                                    <img src="/logo/Bale.png" alt="Bale" style={{ width: "22px" }} />
                                </a>

                                <a href={setting.id_aparat} target="_blank" rel="noopener noreferrer">
                                    <svg viewBox="0 0 80 25" width="40" height="20" fill="#fff">
                                        <path d="M77.67 8C77.13 6.73 76.4 5.6 75.4 4.6..." />
                                    </svg>
                                </a>

                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
                            <h5 className="mb-4">لینک‌های سریع</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <a href="/" className="text-light text-decoration-none">
                                        صفحه اصلی
                                    </a>
                                </li>
                                <li className="mb-2">
                                    <a href="#pricing" className="text-light text-decoration-none">
                                        محصولات
                                    </a>
                                </li>
                                <li className="mb-2">
                                    <a href="#pricing" className="text-light text-decoration-none">
                                        قیمت‌ها
                                    </a>
                                </li>
                                <li className="mb-2">
                                    <a href="#about" className="text-light text-decoration-none">
                                        درباره ما
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
                            <h5 className="mb-4">تماس با ما</h5>

                            <ul className="list-unstyled">

                                <li className="mb-2">
                                    <i className="fas fa-envelope me-2"></i>
                                    {setting.email}
                                </li>

                                <li className="mb-2">
                                    <i className="fas fa-phone me-2"></i>
                                    {setting.phone}
                                </li>

                                <li className="mb-2">
                                    <i className="fas fa-map-marker-alt me-2"></i>
                                    {setting.location}
                                </li>

                            </ul>
                        </div>

                        {/* Enamad */}
                        <div className="col-lg-3">
                            <a
                                href="https://trustseal.enamad.ir/?id=629990&Code=v6l6qg0S3JaxdEhu1GXmw5TvzggUoe5a"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src="https://trustseal.enamad.ir/logo.aspx?id=629990&Code=v6l6qg0S3JaxdEhu1GXmw5TvzggUoe5a"
                                    alt="نماد اعتماد"
                                    style={{ cursor: "pointer" }}
                                />
                            </a>
                        </div>

                    </div>

                    <hr className="my-5" />

                    <div className="row">

                        <div className="col-md-6 text-center text-md-start">
                            <small>
                                <i class="far fa-copyright me-1"></i> ۲۰۲۳ شیوانگار. تمامی حقوق مادی و معنوی این سایت متعلق به شرکت ویرا پژوهان بهین فرتاک است  .
                            </small>
                        </div>

                        <div className="col-md-6 text-center text-md-end">

                            <Link
                                to="/terms"
                                className="text-light text-decoration-none me-3"
                                style={{ pointerEvents: "none", opacity: 0.7 }}
                            >
                                قوانین استفاده (بزودی)
                            </Link>

                            <Link to="/privacy" className="text-light text-decoration-none">
                                حریم خصوصی
                            </Link>

                        </div>

                    </div>

                </div>
            </footer>
        );
    }
}

export default Fotter;