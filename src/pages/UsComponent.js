import React from "react";
import Swal from "sweetalert2";
import "../css/us.css";

class Us extends React.Component {

  constructor(props){
    super(props);

    this.state = {
      name: "",
      phone: "",
      title: "",
      text: "",
      loading: false,
      errors: {}
    };
  }

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };

  handleFocus = (e) => {
    const field = e.target.name;

    this.setState(prev => ({
      errors:{
        ...prev.errors,
        [field]: null
      }
    }));
  };

  handleSubmit = (e) => {
    e.preventDefault();

    this.setState({loading:true});

    fetch("http://reactapp.shivanegar.ir/api/contact",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        name:this.state.name,
        phone:this.state.phone,
        title:this.state.title,
        text:this.state.text
      })
    })
    .then(res => res.json())
    .then(data => {

      this.setState({loading:false});

      if(data.status){

      Swal.fire({
        toast: true,
        position: "top-start",
        icon: "success",
        title: data.message,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
      });


        this.setState({
          name:"",
          phone:"",
          title:"",
          text:"",
          errors:{}
        });

      }else if(data.errors){

        this.setState({
          errors:data.errors
        });

      }

    })
    .catch(() => {

      this.setState({loading:false});

      Swal.fire({
        icon:"error",
        title:"Server Error",
        text:"ارتباط با سرور برقرار نشد"
      });

    });
  };

  render() {

    const {errors} = this.state;

    return (
      <section className="py-5 my-5 hero-section">
        <div className="container">
          <div className="row p-0 m-0">

            <div className="col-lg-5 col-md-6">
              <div className="info-sidebar d-flex flex-column">

                <div style={{marginBottom:"1.5rem"}} className="mt-0">
                  <span
                    className="badge bg-white text-dark rounded-pill px-3 py-2"
                    style={{background:"rgba(255,255,255,0.9)"}}
                  >
                    <i className="fas fa-star text-warning"></i> ارتباط مستقیم
                  </span>
                </div>

                <div className="d-flex justify-content-center">
                  <img
                    src="/img/shivanegar.png"
                    style={{width:"300px"}}
                    alt=""
                    className="m-0 p-0"
                  />
                </div>

                <div className="testimonial-text">
                  <p className="mb-2 fst-italic" style={{fontSize:"0.95rem"}}>
                    هر گونه سوال، پیشنهاد یا انتقادی دارید، خوشحال می شویم با ما در
                    میان بگذارید. تیم ما همواره آماده شنیدن نظرات شماست!!!
                  </p>
                </div>

                <div className="mt-4">
                  <div className="info-item">
                    <div className="info-icon">
                      <i className="fas fa-phone-alt"></i>
                    </div>
                    <div>
                      <div className="fw-bold">پشتیبانی تلفنی</div>
                      <span>۰۹۲۰۳۹۳۴۶۷۷</span>
                    </div>
                  </div>
                </div>

                <div className="mt-2 small opacity-75">
                  <i className="fas fa-shield-alt"></i> حریم خصوصی شما محترم است.
                </div>

              </div>
            </div>

            <div className="col-lg-7 col-md-6">
              <div className="contact-card p-4 p-xl-5">

                <div className="form-header">
                  <h2>
                    <i
                      className="fas fa-comments"
                      style={{color:"var(--primary-color)"}}
                    ></i> تماس با ما
                  </h2>

                  <p>
                    لطفاً اطلاعات خود را وارد کنید، کارشناسان ما در اسرع وقت پاسخگو هستند.
                  </p>
                </div>

                <form onSubmit={this.handleSubmit}>

                  {/* Name */}
                  <div className="mb-4">
                    <label className="form-label">
                      <i className="fas fa-user-circle"></i> نام و نام خانوادگی
                    </label>

                    <input
                      type="text"
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      name="name"
                      value={this.state.name}
                      onChange={this.handleChange}
                      onFocus={this.handleFocus}
                      placeholder="مثال: رضا محمدی"
                    />

                    {errors.name && (
                      <div className="invalid-feedback">
                        {errors.name[0]}
                      </div>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="mb-4">
                    <label className="form-label">
                      <i className="fas fa-user-circle"></i> شماره تماس
                    </label>

                    <input
                      type="text"
                      className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                      name="phone"
                      value={this.state.phone}
                      onChange={this.handleChange}
                      onFocus={this.handleFocus}
                      placeholder="مثال: 09130000000"
                    />

                    {errors.phone && (
                      <div className="invalid-feedback">
                        {errors.phone[0]}
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <div className="mb-4">
                    <label className="form-label">
                      <i className="fas fa-tag"></i> موضوع تماس
                    </label>

                    <input
                      type="text"
                      className={`form-control ${errors.title ? "is-invalid" : ""}`}
                      name="title"
                      value={this.state.title}
                      onChange={this.handleChange}
                      onFocus={this.handleFocus}
                      placeholder="مثال: درخواست مشاوره، پشتیبانی فنی، همکاری"
                    />

                    {errors.title && (
                      <div className="invalid-feedback">
                        {errors.title[0]}
                      </div>
                    )}
                  </div>

                  {/* Message */}
                  <div className="mb-4">
                    <label className="form-label">
                      <i className="fas fa-envelope-open-text"></i> متن پیام شما
                    </label>

                    <textarea
                      className={`form-control ${errors.text ? "is-invalid" : ""}`}
                      rows="5"
                      name="text"
                      value={this.state.text}
                      onChange={this.handleChange}
                      onFocus={this.handleFocus}
                      placeholder="پیام خود را بنویسید..."
                    ></textarea>

                    {errors.text && (
                      <div className="invalid-feedback">
                        {errors.text[0]}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-submit"
                    disabled={this.state.loading}
                  >
                    {this.state.loading ? "در حال ارسال..." : "ارسال پیام"}
                  </button>

                  <p className="small text-muted mt-3 text-center">
                    پاسخ شما ظرف ۲۴ ساعت کاری داده خواهد شد.
                  </p>

                </form>

              </div>
            </div>

          </div>
        </div>
      </section>
    );
  }
}

export default Us;
