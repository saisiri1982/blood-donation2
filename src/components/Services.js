import Raect from "react";
import helpImage from "../assets/image/help.png";

const Services=()=>{
    return(<div className="service-container">
        <div className="text-center">
            <h2 className="service-title">Our Services</h2>
        </div>
    <div className = "row">
        <div className="col-sm-3 text-center service-card">
            <div class="card w-80" style={{marginLeft: "10px"}}>
                <div className = "text-centre">
                    <img src={helpImage} class="card-img-top" style={{height: '100px',width: '100px'}} alt="Card image cap"/>
                </div>
  <div class="card-body">
    <h5 className="card-title">Service 1</h5>
  </div>
</div>
        </div>
        <div className="col-sm-3 text-center service-card">
            <div class="card w-80" style={{marginLeft: "10px"}}>
                <div className = "text-centre">
                    <img src={helpImage} class="card-img-top" style={{height: '100px',width: '100px'}} alt="Card image cap"/>
                </div>
  <div class="card-body">
    <h5 className="card-title">Service 2</h5>
  </div>
</div>
        </div>
        <div className="col-sm-3 text-center service-card">
            <div class="card w-80" >
                <div className = "text-centre">
                    <img src={helpImage} class="card-img-top" style={{height: '100px',width: '100px'}} alt="Card image cap"/>
                </div>
  <div class="card-body">
    <h5 className="card-title">Service 3</h5>
  </div>
</div>
        </div>
        <div className="col-sm-3 text-center service-card">
            <div class="card w-80" style={{marginLeft: "10px"}}>
                <div className = "text-centre">
                    <img src={helpImage} class="card-img-top" style={{height: '100px',width: '100px'}} alt="Card image cap"/>
                </div>
  <div class="card-body">
    <h5 className="card-title">Service 4</h5>
  </div>
</div>
        </div>
    </div>

    
    </div>)

}

export default Services;