import React from "react";
import { Link, Navigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/panel.css";
import "../css/nav.css";
import { FaFileInvoice,FaPlus,FaBars,FaFileAlt,FaDollarSign} from "react-icons/fa";
import Loader from "./LoaderComponent";

class Panel extends React.Component {
    state = {
        loading: true,
        user: null,
        services: [],
        sharings: [],
        setting: null,
        redirect: false,
        Base_URL: null,
        
        // Edit
        showEditModal: false,
        formName: "",
        formImage: null,
        imagePreview: null,
        submitting: false,
        formError: null,
        formPhone: "",
    };
    
    openEditModal = () => {
        this.setState({
            showEditModal: true,
            formName: this.state.user?.name || "",
            formPhone: this.state.user?.mobile || "",
            formImage: null,
            imagePreview: null,
            formError: null,
        });
    };

    handlePhoneChange = (e) => {
        this.setState({ formPhone: e.target.value });
    };


    handleNameChange = (e) => {
        this.setState({ formName: e.target.value });
    };

    handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        this.setState({
            formImage: file,
            imagePreview: URL.createObjectURL(file),
        });
    };

    submitEditProfile = async () => {
        const token = localStorage.getItem("token");
        if (!token) return;

        const { formName, formPhone, formImage } = this.state;

        if (!formName.trim()) {
            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "error",
                title: "وارد کردن نام کامل الزامی است",
                showConfirmButton: false,
                timer: 3000,
            });
            return;
        }

        if (!/^09\d{9}$/.test(formPhone)) {
            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "error",
                title: "شماره موبایل باید با 09 شروع شود و 11 رقم باشد",
                showConfirmButton: false,
                timer: 3000,
            });
            return;
        }

        this.setState({ submitting: true });

        const formData = new FormData();
        formData.append("name", formName);
        formData.append("mobile", formPhone);

        if (formImage) {
            formData.append("img", formImage);
        }

        try {
            const res = await fetch("http://reactapp.shivanegar.ir/api/edit", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) {
                let errorMessage = "خطا در ویرایش اطلاعات";

                if (data.errors) {
                    const firstErrorKey = Object.keys(data.errors)[0];
                    if (firstErrorKey && data.errors[firstErrorKey]?.length > 0) {
                        errorMessage = data.errors[firstErrorKey][0];
                    }
                }

                throw new Error(errorMessage);
            }

            if (!data.success) {
                throw new Error( "خطا در ویرایش اطلاعات");
            }

            this.setState({
                user: data.user,
                submitting: false,
                showEditModal: false,
                formImage: null,
                imagePreview: null,
            });

            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "success",
                title: data.message || "پروفایل با موفقیت بروزرسانی شد",
                showConfirmButton: false,
                timer: 2500,
            });
        } catch (error) {
            this.setState({ submitting: false });

            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "error",
                title: error.message || "خطای ارتباط با سرور",
                showConfirmButton: false,
                timer: 3500,
            });
        }
    };
    
    closeEditModal = () => {
        this.setState({ showEditModal: false });
    };

    componentDidMount() {
        const token = localStorage.getItem("token");

        if (!token) {
            this.setState({ redirect: true });
            return;
        }

        fetch("http://reactapp.shivanegar.ir/api/panel", {
            headers: {
                Accept: "application/json",
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => {
                if (res.status === 401) {
                    this.setState({ redirect: true });
                    return null;
                }
                return res.json();
            })
            .then((data) => {
                if (!data) return;

                this.setState({
                    user: data.user,
                    services: data.services,
                    sharings: data.sharings,
                    setting: data.setting,
                    Base_URL: data.Base_URL,
                    loading: false,
                });
            })
            .catch((err) => {
                console.log("API Error:", err);
                this.setState({ redirect: true });
            });
    }

    render() {
        if (this.state.redirect) return <Navigate to="/login" />;

        if (this.state.loading) {
            return <Loader />;
        }

        const { user, sharings } = this.state;
        const active = sharings.length > 0 ? sharings[0] : null;

        return (
            <div className="container hero-section pt-5">

                <ul className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link to="/">خانه</Link>
                    </li>
                    <li className="breadcrumb-item active">پروفایل</li>
                </ul>

                <div className="dashboard-container shadow-lg overflow-hidden p-5 bg-white mb-5">
                    <div className="row g-3">

                        {/* Profile Card */}
                        <div className="col-xl-4 col-lg-12">
                            <div className="profile-card">
                                <div className="d-flex justify-content-center mb-2">
                                <img
                                    className="avatar-wrapper"
                                    src={user?.img ? this.state.Base_URL + user.img : this.state.Base_URL + "/img/user.png"}
                                    onError={(e) => {
                                        e.target.src = this.state.Base_URL + "/img/user.png";
                                    }}
                                    alt="User"
                                />
                                </div>
                                <h5 className="fw-bold mb-1">{user?.name}</h5>
                                <p className="text-muted small mb-4">{user?.mobile}</p>
                                <button
                                    className="btn btn-primary w-50 rounded-pill py-2 border-0"
                                    onClick={this.openEditModal}
                                >
                                    ویرایش پروفایل
                                </button>
                            </div>
                        </div>

                        {/* Status Items */}
                        <div className="col-xl-3 col-lg-4">

                            <div className="status-box" style={{ backgroundColor: "var(--stat-yellow)" }}>
                                <i className="fa-solid fa-chevron-left"></i>
                                <div className="status-content">
                                    <small>تحقیق درسی</small>
                                    <span>{sharings.length}</span>
                                </div>
                                <div className="icon-shape" style={{ background: "var(--grad-orange)" }}>
                                    <FaFileAlt />
                                </div>
                            </div>

                            <div className="status-box" style={{ backgroundColor: "var(--stat-blue)" }}>
                                <div className="status-content">
                                    <small>رساله ها</small>
                                    <span>0</span>
                                </div>
                                <div className="icon-shape" style={{ background: "var(--grad-blue)" }}>
                                    <FaBars />
                                </div>
                            </div>

                            <div className="status-box" style={{ backgroundColor: "var(--stat-pink)" }}>
                                <i className="fa-solid fa-chevron-left"></i>
                                <div className="status-content">
                                    <small>علاقه ها</small>
                                    <span>0</span>
                                </div>
                                <div className="icon-shape" style={{ background: "var(--grad-pink)" }}>
                                    <FaPlus />  
                                </div>
                            </div>
                        </div>

                        {/* Wallet + Transactions */}
                        <div className="col-xl-2 col-lg-4">
                            <div className="d-flex flex-column h-100">

                                <div className="wallet-card text-center p-4 mb-3">
                                    <small className="text-muted">موجودی شما</small>
                                    <div className="my-4">
                                        <strong>0</strong> <small>تومان</small>
                                    </div>

                                    <Link to="/#pricing" className="btn-increase">
                                        <i className="fa-solid fa-plus me-1"></i> افزایش موجودی
                                    </Link>
                                </div>

                                <div className="status-box mb-0" style={{ backgroundColor: "var(--stat-green)" }}>
                                    <i className="fa-solid fa-chevron-left"></i>
                                    <div className="status-content">
                                        <small>تراکنش ها</small>
                                        <span>0</span>
                                    </div>
                                    <div className="icon-shape" style={{ background: "var(--grad-green)" }}>
                                        <FaDollarSign />
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Active Services */}
                        <div className="col-xl-3 col-lg-4">
                            <div className="blue-promo-card">
                                <FaFileInvoice className="text-success" />
                                <h4 className="fw-bold mb-3">سرویس‌های فعال شما</h4>

                                {active ? (
                                    <div className="active-service-box">
                                        <h3 className="mb-3">{active.pakage.name}</h3>
                                        <div className="service-time">تاریخ فعال‌سازی: {active.time}</div>
                                        <span className="badge bg-success my-2">فعال</span>
                                    </div>
                                ) : (
                                    <p className="text-white">هیچ سرویس فعالی یافت نشد.</p>
                                )}

                            </div>
                        </div>

                    </div>

                    {/* Latest Invoice */}
                    {active && (
                        <div className="row mt-3">
                            <div className="d-flex justify-content-start">
                                <h4 className="fw-bold">
                                    <i className="fa-solid fa-file-invoice text-success"></i>
                                    <span className="ms-2">فاکتور های اخیر</span>
                                </h4>
                            </div>

                            <div className="col-md-4 col-12">
                                <div className="card mt-3">
                                    <div className="card-body order">
                                        <h4 className="card-title">
                                            نام محصول : <span>{active.pakage.name}</span>
                                        </h4>

                                        <p className="text-card m-0 mt-4">
                                            مبلغ فاکتور : <span>{active.transaction_price}</span>
                                        </p>

                                        <p className="text-card m-0 mt-3 mb-3">
                                            تاریخ خرید : <span>{active.time}</span>
                                        </p>

                                        <div className="d-flex justify-content-end">
                                            <Link
                                                to={`/invoice/${active.id}`}
                                                className="btn btn-success"
                                                style={{ borderRadius: "8px", padding: "0.375rem" }}
                                            >
                                                مشاهده
                                            </Link>
                                        </div>

                                    </div>
                                </div>
                            </div>

                        </div>
                    )}
                </div>
                {this.state.showEditModal && (
                    <>
                        <div className="modal fade show d-block" tabIndex="-1">
                            <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">

                                    {/* Header */}
                                    <div className="modal-header">
                                        <h5 className="modal-title fw-bold">
                                            ویرایش پروفایل
                                        </h5>
                                        <button
                                            type="button"
                                            className="btn-close"
                                            onClick={this.closeEditModal}
                                        ></button>
                                    </div>

                                    {/* Body */}
                                    <div className="modal-body">
                                        <div className="text-center mb-2">
                                            <img
                                                src={
                                                    this.state.imagePreview
                                                        ? this.state.imagePreview
                                                        : user?.img
                                                        ? this.state.Base_URL + user.img
                                                        : this.state.Base_URL + "/img/user.png"
                                                }
                                                alt="preview"
                                                className="rounded-circle"
                                                style={{ width: 90, height: 90, objectFit: "cover" }}
                                            />
                                        </div>
                                        {/* Full Name */}
                                        <div className="mb-3">
                                            <label className="form-label">
                                                نام کامل
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={this.state.formName || ''}
                                                onChange={this.handleNameChange}
                                            />
                                        </div>

                                        {/* Phone */}
                                        <div className="mb-3">
                                            <label className="form-label">شماره موبایل</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={this.state.formPhone}
                                                onChange={this.handlePhoneChange}
                                            />
                                        </div>



                                        {/* Image */}
                                        <div className="mb-3">
                                            <label className="form-label">
                                                تصویر پروفایل
                                            </label>
                                            <input
                                                type="file"
                                                className="form-control"
                                                accept="image/*"
                                                onChange={this.handleImageChange}
                                            />
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="modal-footer">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={this.closeEditModal}
                                        >
                                            انصراف
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={this.submitEditProfile}
                                            disabled={this.state.submitting}
                                        >
                                            {this.state.submitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Backdrop */}
                        <div className="modal-backdrop fade show"></div>
                    </>
                )}
            </div>
        );
    }
}

export default Panel;
