import React from "react";
import HomeProd from "./ProductComponent";
import HomeShare from "./ShareComponene";
import '../css/index.css';
import Loader from "./LoaderComponent";
import { FaStar } from "react-icons/fa";

class Home extends React.Component {

    state = {
        services: [],
        sharings: [],
        loading: true
    };

    componentDidMount() {
        fetch("http://reactapp.shivanegar.ir/api")
            .then(res => res.json())
            .then(json => {
                this.setState({
                    services: json.services || [],
                    sharings: json.sharings || [],
                    loading: false
                });
            })
            .catch(err => {
                console.log(err);
                this.setState({ loading: false });
            });
    }

    render() {
        const { services, sharings } = this.state;

        if (this.state.loading) return <Loader />

        return (
            <>
                {/* HERO */}
                <section className="hero-section bg-heder-blue text-white text-center py-5">
                    <div className="container">
                        <div className="row align-items-center">

                            <div className="col-lg-6 mb-4 mb-lg-0">
                                <h1 className="display-5 fw-bold mb-3">
                                    معرفی افزونه های شیوانگار
                                </h1>
                                <p className="lead mb-4 text-justify">
                                    همراهی هوشمند و توانمند برای پژوهشگران و دانشجویان در نوشتن متون علمی در محیط مایکروسافت ورد. با استفاده از شیوانگار، به‌جای یادگیری زمان‌بر ورد به‌صورت حرفه‌ای، خود ورد را به ابزاری حرفه‌ای تبدیل کنید. 
                                </p>

                                <div className="d-flex justify-content-center gap-3">
                                    <a href="/parsaNegar.exe" className="btn btn-primary" download>
                                        <i className="fas fa-download ms-1"></i>
                                        دانلود افزونه
                                    </a>
                                    <a href="#features" className="btn btn-light border">
                                        بیشتر بدانید
                                    </a>
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="ratio ratio-16x9">
                                    <video
                                        src="/video/headerVideo.mp4"
                                        autoPlay
                                        muted
                                        loop
                                        className="w-100 h-100 object-fit-cover vid-border"
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* FEATURES SECTION */}
                <section className="py-5 my-5" id="features">
                    <div className="container">
                        <div className="row align-items-center">

                            <div className="col-lg-6">
                                <div className="ratio ratio-16x9 shadow-sm">
                                    <video
                                        src="/video/B.mp4"
                                        autoPlay
                                        muted
                                        loop
                                        className="w-100 h-100 object-fit-cover rounded"
                                    />
                                </div>
                            </div>

                            <div className="col-lg-6 mt-4 mt-lg-0">
                                <h2 className="fw-bold mb-4 fs-3">
                                    <i class="fas fa-star text-warning me-2"></i>
                                     پارسانگار، افزونه‌ای برای حرفه‌ای شدن دانشجو 
                                </h2>

                                <ul className="list-unstyled">
                                    <li className="mb-2 text-justify">
                                        <div className="me-2 d-inline">
      <FaStar color="gold" size={24} />
                                        </div>
                                             قابلیت‌های پیشرفته‌ای مانند رفرنس‌نویسی، تبدیل خودکار اعداد به فارسی/انگلیسی پ (به‌ویژه در اعداد اعشاری)، ویراستاری متن (اصلاح نیم‌فاصله، تنوین و جایگزینی واژگان بیگانه)، و درج خودکار آیات قرآن و نهج‌البلاغه، این افزونه را به ابزاری منحصربه‌فرد تبدیل کرده است. 
                                    </li>
                                    <li className="mb-2 text-justify">
                                        <div className="me-2 d-inline">
      <FaStar color="gold" size={24} />
                                        </div>
                                         رابط کاربری ساده و یکپارچهٔ پارسانگار در قالب نوار ابزار ورد، حتی کاربران عادی را نیز به یک کاربر حرفه‌ای در ورد تبدیل می‌کند. ضمن آنکه با پشتیبانی از شیوه‌نامه‌های دانشگاهی کشور، از خطاهای رایج فرمت‌بندی پیشگیری کرده و از همان ابتدا امکان نگارش در چارچوب استاندارد را فراهم می‌آورد. 
                                    </li>
                                    <li className="mb-2 text-justify">
                                        <div className="me-2 d-inline">
      <FaStar color="gold" size={24} />
                                        </div>
                                    پارسانگار راه‌کاری جامع و بومی‌سازی‌شده برای تسهیل و استانداردسازی فرآیند نگارش پایان‌نامه، رساله و تحقیق درسی به فارسی است که به‌عنوان افزونه‌ای کاربرمحور در محیط ورد عمل می‌کند. این ابزار با تمرکز بر رفع چالش‌های رایج نگارش در ورد، امکان مدیریت شماره‌گذاری عناوین، ایجاد فهرست‌های پویا، ارجاع‌دهی هوشمند به شکل‌ها و جدول‌ها، و شماره‌گذاری استاندارد فصل‌ها و صفحات را فراهم می‌کند.
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SERVICES */}
                <section className="py-5 bg-light" id="edu">
                    <div className="container">

                        <div className="text-center mb-5">
                            <h2 className="fw-bold">
                                <i className="fas fa-list-check text-primary ms-2"></i>
                                لیست محصولات
                            </h2>
                            <p className="text-muted">همه‌چیز برای موفقیت شما</p>
                        </div>
                        <div className="row g-4">
                            {services.map(service => (
                                <HomeProd
                                    key={service.id}
                                    id={service.id}
                                    name={service.name}
                                    img={service.img}
                                    status={service.status}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* PRICING */}
                <section className="py-5" id="pricing">
                    <div className="container">

                        <div className="text-center mb-5">
                            <h2 className="fw-bold">
                                <i className="fas fa-tags text-primary ms-2"></i>
                                بسته های اقتصادی پارسانگار
                            </h2>
                            <p className="text-muted">قیمت‌ها بدون ارزش افزوده</p>
                        </div>
                        <div className="row g-4 justify-content-center">
                            {sharings.map(item => (
                                <HomeShare key={item.id} {...item} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* collabs */}
                <section className="py-3 my-5 mt-4 pb-0" id="pricing">
                    <div className="container">
                        <div className="row mb-5 text-center">
                            <div>
                                <h2 className="fw-bold">همکاری با دانشگاه های</h2>
                            </div>
                        </div>

                        <div className="row justify-content-center">
                            <div className="col-md-2 col-12 mt-md-0 mt-5" style={{ textAlign: "center" }}>
                                <span>
                                    <img
                                        src="/img/logo/Logo-ElmiKarbordi.png"
                                        alt="لوگوی دانشگاه علمی کاربردی"
                                        style={{ width: "100px" }}
                                    />
                                </span>
                            </div>

                            <div className="col-md-2 col-12 mt-md-0 mt-5" style={{ textAlign: "center" }}>
                                <span>
                                    <img
                                        src="/img/logo/Background.png"
                                        alt="لوگوی دانشگاه"
                                        style={{ width: "100px" }}
                                    />
                                </span>
                            </div>

                            <div className="col-md-2 col-12 mt-md-0 mt-5" style={{ textAlign: "center" }}>
                                <span>
                                    <img
                                        src="/img/logo/2222.png"
                                        alt="لوگوی دانشگاه"
                                        style={{ width: "125px" }}
                                    />
                                </span>
                            </div>

                            <div className="col-md-2 col-12 mt-md-0 mt-5" style={{ textAlign: "center" }}>
                                <span>
                                    <img
                                        src="/img/logo/logoYazdUniversity.png"
                                        alt="لوگوی دانشگاه یزد"
                                        style={{ width: "75px" }}
                                    />
                                </span>
                            </div>

                            <div className="col-md-2 col-12 mt-md-0 mt-5" style={{ textAlign: "center" }}>
                                <span>
                                    <img
                                        src="/img/logo/11111.png"
                                        alt="لوگوی دانشگاه"
                                        style={{ width: "70px" }}
                                    />
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

            </>
        );
    }
}

export default Home;
