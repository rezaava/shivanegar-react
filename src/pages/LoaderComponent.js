import "../css/loader.css";

function Loader() {
  return (
    <div className="page-loader">
      <div className="spinner-box">
        <div className="pulse-ring"></div>
        <div className="pulse-ring delay"></div>
        <div className="center-dot"></div>
      </div>
    </div>
  );
}

export default Loader;
