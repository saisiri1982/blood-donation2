import React from "react";
import Header from "../components/Header";
import img1 from "../assets/image/img1.webp";
import Footer from '../components/Footer';

const About=()=>{
    return(
        <>
        <Header />
        <div className="text-center mt-4 mb-4">
            <h3>About Our Bank</h3>
        </div>
        <div className="container mt-4">
            <div className="row">
            <div className="col-sm-6">
                <h4>Our Mission</h4>
                <p>Welcome to our Blood Bank! We are committed to saving lives by connecting generous donors with those in urgent need. Our system ensures safe, efficient blood collection, storage, and distribution, supporting hospitals and communities every day. Donate blood, save lives—it starts with you!</p>
                <p>Welcome to our Blood Bank! We are committed to saving lives by connecting generous donors with those in urgent need. Our system ensures safe, efficient blood collection, storage, and distribution, supporting hospitals and communities every day. Donate blood, save lives—it starts with you!</p>
            </div>
            <div className="col-sm-6 text-center pt-4">
                <img src={img1} className = "about-image" />
              </div>
        </div>
        <div className="row">
            <div className="col-sm-6 text-center pt-4">
                <img src={img1} className="about-image" />
            </div>
            <div className="col-sm-6">
                <h4>Donor Commitment</h4>
                <p>We welcome healthy individuals to donate blood voluntarily. Each donation can help save up to three lives, making every donor a true hero.</p>
                <p>We welcome healthy individuals to donate blood voluntarily. Each donation can help save up to three lives, making every donor a true hero.</p>
            </div>
        </div>
        <div className="row">
            <div className="col-sm-6">
                <h4>Secure Storage</h4>
                <p>All collected blood undergoes strict testing and is safely stored under controlled conditions. We maintain quality through regular checks and medical standards.</p>
                <p>All collected blood undergoes strict testing and is safely stored under controlled conditions. We maintain quality through regular checks and medical standards.</p>

            </div>
            <div className="col-sm-6 text-center pt-4">
                <img src={img1} className = "about-image" />
              </div>
        </div>
        <div className="row">
            <div className="col-sm-6 text-center pt-4">
                <img src={img1} className="about-image" />
            </div>
            <div className="col-sm-6">
                <h4>Community Impact</h4>
                <p>Our platform connects donors, recipients, and hospitals seamlessly. We support emergency responses and promote regular donations through awareness and drives.</p>
                <p>Our platform connects donors, recipients, and hospitals seamlessly. We support emergency responses and promote regular donations through awareness and drives.</p>
            </div>
        </div>
        <div className="row mb-4">
            <div className="col-sm-12">
                <h4>T&C</h4>
                <p>By using our Blood Bank Management System, users agree to provide accurate information, follow eligibility guidelines, and use the platform ethically. Donor data remains confidential. The system is for non-commercial use, and misuse may result in account suspension or legal action.</p>
            </div>
        </div>
        </div>
        <Footer />
        </>
    );
}

export default About;