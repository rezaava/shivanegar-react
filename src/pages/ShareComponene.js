import React from "react";
import { FaCoins, FaGraduationCap } from "react-icons/fa";
import Swal from "sweetalert2";

class HomeShare extends React.Component {

    handlePayment = async () => {
        try {

            const res = await fetch("http://reactapp.shivanegar.ir/api/payment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + localStorage.getItem("token")
                },
                body: JSON.stringify({
                    product_id: this.props.id
                })
            });

            const data = await res.json();

            if (data.payment_url) {
                window.location.href = data.payment_url;
            } else {
                Swal.fire({
                    toast: true,
                    position: "top-start",
                    icon: "error",
                    title: "خطا در شروع پرداخت",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true
                });
            }

        } catch (e) {
            console.error(e);
                Swal.fire({
                    toast: true,
                    position: "top-start",
                    icon: "error",
                    title: "خطا در شروع پرداخت",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true
                });
        }
    }

    render() {

        const price = Number(this.props.price);
        const off = Number(this.props.off);

        const finalPrice = price - (price * off) / 100;
        const profit = (price * off) / 100;

        return (
            <div className="col-md-3">
                <div className="card price-card shadow h-100 border-primary border-2">

                    <div className="card-body p-4 d-flex flex-column justify-content-between">

                        <div className="text-center">

                            <h5 className="card-title fw-bold" style={{ height: "50px" }}>
                                <FaGraduationCap size={24} className="me-2 text-primary" />
                                {this.props.name}
                            </h5>

                            <div className="my-4">

                                <p className="text-danger text-decoration-line-through fs-6">
                                    {price.toLocaleString()} تومان
                                </p>

                                <span className="fw-bold text-primary fs-2">
                                    {finalPrice.toLocaleString()} تومان
                                </span>

                                <p className="text-muted mt-3 small">
                                    <FaCoins className="text-warning me-1" />
                                    {profit.toLocaleString()} تومان سود خرید شما
                                </p>

                            </div>

                        </div>

                        {this.props.features && (
                            <ul className="mb-4">
                                {this.props.features.map((item, index) => (
                                    <li key={index} className="mb-2">
                                        <i className="fas fa-check-circle text-success me-2"></i>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        )}

                        <button
                            onClick={this.handlePayment}
                            className="btn btn-primary w-100 rounded-pill py-2"
                        >
                            <i className="fas fa-shopping-cart me-2"></i>
                            خرید اشتراک
                        </button>

                    </div>

                </div>
            </div>
        );
    }
}

export default HomeShare;
