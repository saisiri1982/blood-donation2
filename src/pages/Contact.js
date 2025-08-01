import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
      <Header />
      <div className="container">
        <div className="text-center mt-4">
          <h2>Connect With Us</h2>
        </div>
        <div className="row container-control">
          <div className="col-sm-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1912.3615168421425!2d80.57776564261367!3d16.54007448326295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35ef005d4ccc5d%3A0xf05afb533d35f874!2sMGR%20HOME!5e0!3m2!1sen!2sin!4v1753700578442!5m2!1sen!2sin"width="500"height="450"allowFullScreen=""loading="lazy"referrerPolicy="no-referrer-when-downgrade"title="Blood Bank Location" ></iframe>
            
          </div>

          <div className="col-sm-6">
            <div className="form-group mt-4">
              <label htmlFor="name">Name:</label>
              <input type="text" className="form-control" />
            </div>

            <div className="form-group mt-4">
              <label htmlFor="email">Email:</label>
              <input type="email" className="form-control" />
            </div>

            <div className="form-group mt-4">
              <label htmlFor="mobile">Mobile Number:</label>
              <input type="text" className="form-control" />
            </div>

            <div className="form-group mt-4 mb-4">
              <label htmlFor="message">Message:</label>
              <textarea className="form-control"></textarea>
            </div>

            <div className="form-group mt-4">
              <button className="btn btn-danger">Submit</button>
            </div>
          </div>
        </div>
        <div style={{background :'red', marginTop : '20px',marginBottom: '20px'}}>
            <div className="container">
                <div classNmae="row">
            <div className="col-sm-12">
                <p className="mt-4 mb-8 white-color"><b>
                Address: LifeStream Blood Bank<br />
                Library road, President street<br />
                Gollapudi, Vijayawada – 521225<br />
                Andhra Pradesh, India
              </b>
            </p>
            <p className="white-color"><b>Phone: </b> 8374136376
            </p>
            <p className="white-color">
              <b>Email: </b> lifestream@bb.com
            </p>
            </div>
        </div>
      </div>

            </div>
        </div>
        
      <Footer />
    </>
  );
};

export default Contact;