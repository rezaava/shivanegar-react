import React from "react";
import "../css/aboutus.css";
import Loader from "./LoaderComponent";

class AboutUs extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            title: "",
            text: "",
            loading: true
        };
    }

    componentDidMount() {
        fetch("http://reactapp.shivanegar.ir/api/aboutus")
            .then(res => res.json())
            .then(json => {
                this.setState({
                    title: json.setting.titrAbout,
                    text: json.setting.mtnAbout,
                    loading: false
                });
            })
            .catch(err => {
                console.log(err);
                this.setState({ loading: false });
            });
    }

    render() {

        if(this.state.loading){
            return <Loader/>
        }

        return (
            <div className="container hero-section about-page">

                <div className="about-card">

                    <h1 className="section-title">
                        {this.state.title}
                    </h1>

                    <p className="about-text">
                        {this.state.text}
                    </p>

                </div>

            </div>
        );
    }
}

export default AboutUs;
