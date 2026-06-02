import React from "react";
import { Link, Navigate } from "react-router-dom";
import "../css/login.css";
import Swal from "sweetalert2";

class Login extends React.Component {
    state = {
        mobile: "",
        password: "",
        loading: false,
        redirect: false
    };

    componentDidMount() {        
        document.body.classList.add("login-page");

        const token = localStorage.getItem("token");

        if (token) {
            this.setState({ redirect: true });
        }
    }

    componentWillUnmount() {
        document.body.classList.remove("login-page");
    }

    handleChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    getErrorMessage = (data) => {
        if (data?.message) return data.message;

        if (data?.errors) {
            const firstError = Object.values(data.errors)[0];
            if (Array.isArray(firstError) && firstError.length > 0) {
                return firstError[0];
            }
        }

        return "خطایی رخ داده است.";
    };

    handleSubmit = async (e) => {
        e.preventDefault();

        if (this.state.loading) return;

        this.setState({ loading: true });

        try {
            const response = await fetch("http://reactapp.shivanegar.ir/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    phone: this.state.mobile.trim(),
                    password: this.state.password
                })
            });

            const data = await response.json();

            // بررسی خطا
            if (!response.ok) {
                throw new Error(this.getErrorMessage(data));
            }

            if (!data.token) {
                throw new Error("توکن ورود از سمت سرور دریافت نشد.");
            }

            // ذخیره‌ی توکن
            localStorage.setItem("token", data.token);


            Swal.fire({
                toast: true,
                icon: "success",
                title: data.message || "با موفقیت وارد شدید.",
                position: "top-start",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true
            });

            setTimeout(() => {
                this.setState({ redirect: true });
            }, 2000);
        } catch (error) {
            Swal.fire({
                toast: true,
                icon: "error",
                title: error.message,
                position: "top-start",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true
            });
        } finally {
            this.setState({ loading: false });
        }
    };

    render() {
        if (this.state.redirect) {
            return <Navigate to="/panel" />;
        }

        return (
            <div className="login-body">
                <div className="container d-flex justify-content-center">
                    <div className="row main-card g-0 reverse-row">
                        <div className="col-md-6 image-side">
                            <img
                                src="/img/shivaLogo.png"
                                alt="Shivanegar"
                                className="img-fluid"
                                style={{ maxWidth: "300px", marginBottom: "20px" }}
                            />
                            <p className="text-center fw-bold" style={{ opacity: 0.8 }}>
                                به دنیای جذاب و لذت بخش شیوانگار خوش آمدید.
                            </p>
                        </div>

                        <div className="col-md-6 form-side">
                            <div className="mb-4 header-title d-flex align-items-center">
                                <Link to="/" className="back-btn">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </Link>
                                <h2 className="text-center fw-bold m-0 p-0 flex-grow-1">
                                    صفحه ورود
                                </h2>
                            </div>

                            <form className="px-4" onSubmit={this.handleSubmit}>
                                <div className="floating-group mb-4">
                                    <input
                                        type="text"
                                        className="form-control floating-input"
                                        name="mobile"
                                        value={this.state.mobile}
                                        onChange={this.handleChange}
                                        placeholder=" "
                                    />
                                    <label className="floating-label text-black">
                                        شماره موبایل
                                    </label>
                                </div>

                                <div className="floating-group mb-4">
                                    <input
                                        type="password"
                                        className="form-control floating-input"
                                        name="password"
                                        value={this.state.password}
                                        onChange={this.handleChange}
                                        placeholder=" "
                                    />
                                    <label className="floating-label text-black">
                                        رمز عبور
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-custom w-100"
                                    disabled={this.state.loading}
                                >
                                    {this.state.loading ? "در حال ورود..." : "ورود به سیستم"}
                                </button>

                                <p className="text-center mt-4 small text-black">
                                    حساب کاربری ندارید؟{" "}
                                    <Link
                                        to="/register"
                                        className="fw-bold text-decoration-none"
                                        style={{ color: "#2555ff" }}
                                    >
                                        ثبت نام کنید
                                    </Link>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Login;
