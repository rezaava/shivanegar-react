import React from "react";
import '../css/parsa.css';
import withRouter from "./withRouter";
import Loader from "./LoaderComponent";
import { FaVideo } from "react-icons/fa";

class Service extends React.Component {

constructor(props){
super(props);
const { id } = this.props.params;

this.state = {
loading: true,
service: null,
videos: [],
id: id

};
}

componentDidMount(){

fetch(`http://reactapp.shivanegar.ir/api/service/${this.state.id}`,{
method:"get"
})
.then(res => res.json())
.then(data => {
this.setState({
service: data.service,
videos: data.videos,
loading: false
});

})
.catch(err=>{
console.log(err);
});

}

render(){
if(this.state.loading){
    return <Loader/>
}
return (

<section className="py-5 my-5">
<div className="container mt-4">

<div className="row text-center mb-5">
<div className="col">

<h1 className="fw-bold display-5">
<FaVideo className="me-3 text-primary" />
{this.state.service ? "ویدیوهای آموزشی " + this.state.service.name : ""}
</h1>

<p className="text-muted mt-4">
{this.state.service ? this.state.service.description : ""}
</p>

<div
className="alert alert-info border-start-0 border-end-0 border-5 border-primary rounded-0 mt-4"
style={{backgroundColor: "rgba(67, 97, 238, 0.1)"}}
>

<div className="d-flex align-items-center">

<i className="fas fa-info-circle fs-4 text-primary me-3"></i>

<div className="text-start">

<h6 className="mb-1 fw-bold">
راهنمای استفاده از ویدیوها
</h6>

<p
className="mb-0"
style={{fontSize:"0.95rem"}}
>
ویدیوها به ترتیب آموزش از مبتدی تا پیشرفته مرتب شده‌اند. توصیه می‌کنیم از ویدیوی اول شروع کنید.
</p>

</div>

</div>

</div>


</div>
</div>


<div className="row g-4">

{this.state.videos.map((video)=>{

let badge;

if(video.sath_video == 1){
badge =
<span className="badge bg-primary bg-opacity-10 text-primary">
<i className="fas fa-play-circle me-1"></i>
مبتدی
</span>
}

else if(video.sath_video == 2){
badge =
<span className="badge badge-medium">
<i className="fas fa-chart-line me-1"></i>
متوسط
</span>
}

else{
badge =
<span className="badge bg-danger bg-opacity-10 text-danger">
<i className="fas fa-rocket me-1"></i>
پیشرفته
</span>
}

return(

<div className="col-lg-3 col-md-6" key={video.id}>

<div className="video-card">

<div className="ratio ratio-16x9 shadow rounded overflow-hidden">

<iframe src={video.video} allowFullScreen></iframe>

</div>

<div className="mt-3">

<div className="d-flex align-items-center mb-2">

<div className="position-relative">

<img
src="/img/shivaLogo.png"
style={{width:"50px", height:"50px",border:"2px solid var(--primary-color)",borderRadius:"50%"}}
alt=""
/>

</div>

<div className="me-2">

<p className="m-0 fw-bold ms-2" style={{fontSize:"0.9rem"}}>
{video.onvan_video}
</p>

</div>

</div>

<div className="d-flex justify-content-end align-items-center mt-2">
{badge}
</div>

</div>

</div>

</div>

)

})}

</div>

</div>
</section>

);

}
}

export default withRouter(Service);