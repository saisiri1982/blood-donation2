import React from "react";
import donorimage from "../assets/image/donorimage.jpg";
import { Link } from 'react-router-dom';

const Donor=()=>{
    return(
    <div className="row" style={{marginTop: '20px',marginBottom: '20px'}}>
        <div className="col-sm-6">
            <div className="text-center">
                <h2 style={{color: 'red',marginBottom: '20px', marginTop: '20px'}}>Become a Donor</h2>
            </div>
            <div style={{display: 'flex', justifyContent: 'center'}}>
            <div style={{width: '80%'}}>
                <p>Becoming a blood donor is a profound act of compassion, offering a critical lifeline to individuals facing traumatic injuries, undergoing major surgeries, battling chronic illnesses, or those with various blood disorders. Your generous contribution, a process that is both quick and safe, can be separated into components like red blood cells, plasma, and platelets, each vital for specific medical needs. While saving up to three lives with a single donation, you also receive a mini health check-up, gaining insights into your blood pressure, pulse, temperature, and iron levels, thereby promoting your own well-being. Ultimately, donating blood is a powerful and essential way to give back to the community, directly contributing to the health and recovery of countless people who depend on this invaluable gift of life.</p>
            </div>
            </div>
            <div className="text-center">
                <Link to={'/donor-request'}className="btn btn-danger" style={{marginTop: '90px'}}>Join Us</Link>
            </div>
        </div>
        <div className="col-sm-6">
            <img src={donorimage}  style={{width: '100%'}}/>
        </div>
        
        </div>)
}

export default Donor;