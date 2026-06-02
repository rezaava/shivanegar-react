import React from "react";

class HomeProd extends React.Component {
    render() {
        return (
            <div className="col-sm-6 col-md-4 col-lg-3">
                <div className="card shadow-sm h-100 text-center p-3">

                    <img
                        src={`http://reactapp.shivanegar.ir/${this.props.img}`}
                        className="mx-auto rounded mb-3"
                        style={{ width: 200, objectFit: "contain" }}
                        alt={this.props.name}
                    />

                    <h5 className="fw-bold mb-3">{this.props.name}</h5>

                    <div>
                        {this.props.status === "1" ? (
                            <a
                                href={`/videos/${this.props.id}`}
                                className="btn btn-primary rounded-pill w-50 btn-sm"
                            >
                                مشاهده
                            </a>
                        ) : (
                            <span className="btn btn-secondary btn-sm rounded-pill w-50 disabled">
                                بزودی
                            </span>
                        )}
                    </div>

                </div>
            </div>
        );
    }
}

export default HomeProd;
