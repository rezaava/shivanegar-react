import React from "react";
import { Link, Navigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/login.css";

class Register extends React.Component {
    state = {
        form: {
            name: "",
            mobile: "",
            password: "",
            password_re: "",
        },
        errors: {},
        message: "",
        redirect: false,
        loading: false,
    };

    componentDidMount() {
        if (localStorage.getItem("token")) {
            this.setState({ redirect: true });
        }
        document.body.classList.add("login-page");
    }

    componentWillUnmount() {
        document.body.classList.remove("login-page");
    }

    handleChange = (e) => {
        const { name, value } = e.target;

        this.setState((prevState) => ({
            form: {
                ...prevState.form,
                [name]: value,
            },
            errors: {
                ...prevState.errors,
                [name]: null,
            },
            message: "",
        }));
    };

    handleSubmit = (e) => {
        e.preventDefault();

        this.setState({
            loading: true,
            errors: {},
            message: "",
        });

        fetch("http://reactapp.shivanegar.ir/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify(this.state.form),
        })
        .then(response => response.json().then(data => ({
            ok: response.ok,
            data
        })))
        .then(res => {
            if (!res.ok) {
                this.setState({
                    errors: res.data.errors || {},
                    message: res.data.message || "خطایی رخ داده است",
                    loading: false,
                });
                return;
            }

            if (res.data.token) {
                localStorage.setItem("token", res.data.token);
            }

            this.setState({
                loading: false,
                message: res.data.message || "ثبت نام با موفقیت انجام شد",
            });

            // redirect
            setTimeout(() => {
                window.location.href = "/panel";
            }, 1000);
        })
        .catch(() => {
            this.setState({
                loading: false,
                message: "ارتباط با سرور برقرار نشد",
            });
        });
    };
    
    renderError = (field) => {
        const { errors } = this.state;
        if (!errors[field]) return null;

        return <div className="text-danger small mt-1">{errors[field][0]}</div>;
    };

    render() {
        const { form, loading, message } = this.state;

        if (this.state.redirect) {
            return <Navigate to="/panel" />;
        }

        return (
            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                <div className="row main-card g-0 reverse-row shadow-lg">
                    <div className="col-md-6 image-side text-center d-flex flex-column justify-content-center align-items-center">
                        <img
                            src="/img/shivaLogo.png"
                            alt="logo"
                            className="img-fluid mb-3"
                            style={{ maxWidth: 350, borderRadius: 20 }}
                        />
                        <p className="text-muted small m-0">
                            به دنیای مدرن مدیریت مقاله ها خوش آمدید
                        </p>
                    </div>

                    <div className="col-md-6 form-side p-4 d-flex flex-column justify-content-center px-5">
                        <h2
                            className="text-center mb-4 fw-bold py-3"
                            style={{ color: "var(--primary-color)" }}
                        >
                            صفحه ثبت نام
                        </h2>

                        {message && (
                            <div className="alert alert-info text-center py-2">
                                {message}
                            </div>
                        )}

                        <form onSubmit={this.handleSubmit}>
                            <div className="floating-group mb-4 mt-3">
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control floating-input"
                                    placeholder=" "
                                    value={form.name}
                                    onChange={this.handleChange}
                                    required
                                />
                                <label className="floating-label text-black">
                                    نام و نام خانوادگی
                                </label>
                                {this.renderError("name")}
                            </div>

                            <div className="floating-group mb-4">
                                <input
                                    type="text"
                                    name="mobile"
                                    className="form-control floating-input"
                                    placeholder=" "
                                    value={form.mobile}
                                    onChange={this.handleChange}
                                    required
                                />
                                <label className="floating-label text-black">
                                    شماره موبایل
                                </label>
                                {this.renderError("mobile")}
                            </div>

                            <div className="floating-group mb-4">
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control floating-input"
                                    placeholder=" "
                                    value={form.password}
                                    onChange={this.handleChange}
                                    required
                                />
                                <label className="floating-label text-black">
                                    رمز عبور
                                </label>
                                {this.renderError("password")}
                            </div>

                            <div className="floating-group mb-4">
                                <input
                                    type="password"
                                    name="password_re"
                                    className="form-control floating-input"
                                    placeholder=" "
                                    value={form.password_re}
                                    onChange={this.handleChange}
                                    required
                                />
                                <label className="floating-label text-black">
                                    تکرار رمز عبور
                                </label>
                                {this.renderError("password_re")}
                            </div>

                            <button
                                type="submit"
                                className="btn btn-custom w-100"
                                disabled={loading}
                            >
                                {loading ? "در حال ثبت نام..." : "ثبت نام"}
                            </button>

                            <p className="text-center mt-4 small text-black">
                                حساب کاربری دارید؟{" "}
                                <Link to="/login" className="fw-bold text-decoration-none">
                                    ورود کنید
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        );
    }
}

export default Register;
