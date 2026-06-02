import React from "react";
import Loader from "./LoaderComponent";
import '../css/invoice.css';
import '../css/nav.css';
import withRouter from "./withRouter";
import { Navigate } from "react-router-dom";

class Invoice extends React.Component {

    constructor(props) {
        super(props);

        const { id } = this.props.params;

        this.state = {
            loading: true,
            invoice: null,
            properties: [],
            transaction: null,
            user: null,
            setting: null,
            id: id
        };
    }

    downloadPdf() {

        const token = localStorage.getItem("token");

        fetch(`http://reactapp.shivanegar.ir/api/pdf/${this.state.id}`, {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Authorization": "Bearer " + token
            }
        })
        .then(res => res.json())
        .then(data => {

            if (data.url) {

                window.location.href = data.base_url + data.url;

            } else {

                alert("خطا در ساخت PDF");

            }

        })
        .catch(err => {
            console.error(err);
            alert("خطا در دریافت فایل");
        });
    }


    componentDidMount() {
        const token = localStorage.getItem("token");
        
        if (!token) {
            this.setState({ redirect: true });
            return;
        }

        
        fetch(`http://localhost:8000/api/invoice/${this.state.id}`, {
            method: "GET",
            headers: {
                "Accept": "application/json",
                "Authorization": "Bearer " + token
            }
        })
        .then(res => res.json())
        .then(data => {

            this.setState({
                invoice: data.invoice,
                properties: data.properties,
                transaction: data.transaction,
                user: data.user,
                setting: data.setting,
                loading: false
            });

        })
        .catch(() => {
            this.setState({ loading: false });
        });
    }

    formatPrice(num){
        return Number(num || 0).toLocaleString('fa-IR');
    }

    renderContent() {

        const { invoice, properties, transaction, user, setting } = this.state;

        if(!invoice) return null;

        const price = transaction?.value || 0;
        const discount = price * ((transaction?.fee || 0) / 100);
        const afterDiscount = price - discount;
        const tax = afterDiscount * 0.10;
        const total = afterDiscount + tax;

        return (

            <div className="container my-5 py-5 invoice-container hero-section">

                <div className="invoice-card mt-2">

                    <div className="header-card">
                        <div>

                            <div className="invoice-id">
                                فاکتور شماره: INV-{invoice.id}
                            </div>

                            <div className="invoice-title">
                                {invoice.name}
                            </div>

                            <div className="invoice-date">
                                تاریخ: {transaction?.created_at_jalali}
                            </div>

                        </div>
                    </div>


                    <div className="row">

                        <div className="col-md-6">

                            <div className="info-section">

                                <h5 className="mb-3" style={{color:"var(--accent-green)"}}>
                                    اطلاعات فروشنده
                                </h5>

                                <div className="info-row">
                                    <div className="info-label">نام شرکت:</div>
                                    <div className="info-value">{setting?.site_name || '-'}</div>
                                </div>

                                <div className="info-row">
                                    <div className="info-label">شناسه ملی:</div>
                                    <div className="info-value">{setting?.national_code || '-'}</div>
                                </div>

                                <div className="info-row">
                                    <div className="info-label">آدرس:</div>
                                    <div className="info-value">{setting?.address || '-'}</div>
                                </div>

                                <div className="info-row">
                                    <div className="info-label">تلفن:</div>
                                    <div className="info-value">{setting?.phone || '-'}</div>
                                </div>

                            </div>

                        </div>


                        <div className="col-md-6">

                            <div className="info-section">

                                <h5 className="mb-3" style={{color:"var(--accent-green)"}}>
                                    اطلاعات مشتری
                                </h5>

                                <div className="info-row">
                                    <div className="info-label">نام مشتری:</div>
                                    <div className="info-value">{user?.name}</div>
                                </div>

                                <div className="info-row">
                                    <div className="info-label">ایمیل:</div>
                                    <div className="info-value">{user?.email}</div>
                                </div>

                                <div className="info-row">
                                    <div className="info-label">آدرس:</div>
                                    <div className="info-value">{user?.address || '-'}</div>
                                </div>

                                <div className="info-row">
                                    <div className="info-label">تلفن:</div>
                                    <div className="info-value">{user?.mobile || '-'}</div>
                                </div>

                            </div>

                        </div>

                    </div>


                    <div>

                        <h5 className="mb-3" style={{color:"var(--accent-green)"}}>
                            آیتم‌های فاکتور
                        </h5>

                        <table className="items-table">

                            <thead>
                                <tr>
                                    <th>ردیف</th>
                                    <th>شرح کالا / خدمات</th>
                                    <th>تعداد</th>
                                    <th>قیمت واحد</th>
                                    <th>مبلغ</th>
                                </tr>
                            </thead>

                            <tbody>

                                {properties.map((item,index)=>(
                                    <tr key={index}>
                                        <td>{index+1}</td>
                                        <td>{item.name}</td>
                                        <td>1</td>
                                        <td>{this.formatPrice(transaction?.value)}</td>
                                        <td>{this.formatPrice(transaction?.value)}</td>
                                    </tr>
                                ))}

                            </tbody>

                        </table>

                    </div>


                    <div className="total-row">
                        <span>جمع کل:</span>
                        <span>{this.formatPrice(price)} تومان</span>
                    </div>

                    <div className="total-row">
                        <span>تخفیف ({transaction?.fee || 0}٪):</span>
                        <span>{this.formatPrice(discount)} تومان</span>
                    </div>

                    <div className="total-row">
                        <span>مالیات بر ارزش افزوده (۱۰٪):</span>
                        <span>{this.formatPrice(tax)} تومان</span>
                    </div>

                    <div className="total-row total-amount">
                        <span>مبلغ قابل پرداخت:</span>
                        <span>{this.formatPrice(total)} تومان</span>
                    </div>


                    <div className="info-section mt-4">

                        <h5 className="mb-3" style={{color:"var(--accent-green)"}}>
                            اطلاعات پرداخت
                        </h5>

                        <div className="row">

                            <div className="col-md-6">

                                <div className="info-row">
                                    <div className="info-label">تاریخ پرداخت:</div>
                                    <div className="info-value">
                                        {transaction?.updated_at_jalali}
                                    </div>
                                </div>

                                <div className="info-row">
                                    <div className="info-label">روش پرداخت:</div>
                                    <div className="info-value">
                                        آنلاین
                                    </div>
                                </div>

                            </div>


                            <div className="col-md-6">

                                <div className="info-row">
                                    <div className="info-label">شماره تراکنش:</div>
                                    <div className="info-value">
                                        {transaction?.traking_code}
                                    </div>
                                </div>

                                <div className="info-row">
                                    <div className="info-label">وضعیت پرداخت:</div>
                                    <div className="info-value">
                                        {transaction?.status === 2 ? "پرداخت شده" : "در انتظار پرداخت"}
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>


                    <div className="action-buttons">

                        <a href="/panel"
                           className="btn btn-primary fw-bold mx-3"
                           style={{borderRadius:"4px",padding:"12px 30px"}}
                        >
                            بازگشت به داشبورد
                        </a>
                        <button
                            onClick={() => this.downloadPdf()}
                            className="btn btn-success"
                            style={{borderRadius:"4px",padding:"12px 30px"}}
                        >
                            دانلود PDF
                        </button>
                    </div>
                </div>



                <div className="invoice-card">

                    <h5 className="mb-3" style={{color:"var(--accent-green)"}}>
                        توضیحات و یادداشت‌ها
                    </h5>

                    <div className="info-row">
                        <div className="info-label">توضیحات:</div>
                        <div className="info-value">{invoice.one || '-'}</div>
                    </div>

                    <div className="info-row">
                        <div className="info-label">یادداشت:</div>
                        <div className="info-value">{invoice.two || '-'}</div>
                    </div>

                    <div className="info-row">
                        <div className="info-label">جزئیات:</div>
                        <div className="info-value">{invoice.there || '-'}</div>
                    </div>

                    <div className="info-row">
                        <div className="info-label">اطلاعات تکمیلی:</div>
                        <div className="info-value">{invoice.four || '-'}</div>
                    </div>

                </div>

            </div>
        );
    }

    render() {
        if (this.state.redirect) return <Navigate to="/login" />;

        if(this.state.loading){
            return <Loader/>
        }

        return this.renderContent();
    }
}

export default withRouter(Invoice);