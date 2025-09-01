import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import aimage from '../assets/images/m1.webp';
import aimage1 from '../assets/images/m2.webp';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Member() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
    const plans = [
    {
      id: 1,
      name: "Basic Plan",
      price: "₹499/month",
      features: [
        "4 laundry pickups per month",
        "Free ironing",
        "Standard delivery (48 hrs)",
        "Basic stain removal",
      ],
      button: "Get Started",
    },
    {
      id: 2,
      name: "Premium Plan",
      price: "₹999/month",
      features: [
        "8 laundry pickups per month",
        "Free ironing & folding",
        "Express delivery (24 hrs)",
        "Advanced stain removal",
        "10% off on dry cleaning",
      ],
      button: "Choose Plan",
    },
    {
      id: 3,
      name: "Elite Plan",
      price: "₹1499/month",
      features: [
        "Unlimited laundry pickups",
        "Premium ironing & folding",
        "Priority delivery (same day)",
        "Eco-friendly detergents",
        "20% off on dry cleaning",
        "Dedicated support",
      ],
      button: "Go Elite",
    },
  ];
return (
      <>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg px-3 justify-content-start" style={{ backgroundColor: 'purple' }} data-aos="flip-right">
          <div className="container-fluid">
            <Link className="navbar-brand text-white" to="/">FRESHFOLD</Link>
            <Link to="/">
                                    <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                    </Link>
            <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
  
            <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
              <ul className="navbar-nav">
                <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                <li className="nav-item mx-2"><Link to="/price" className="nav-link text-white">PRICE LIST</Link></li>
                 <li className="nav-item mx-2"><Link to="/service" className="nav-link text-white">SERVICES</Link></li>

                 <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                 <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>

                <li className="nav-item mx-2"><Link to="/member" className="nav-link text-white">MEMBERSHIP PLANS</Link></li>

                <li className="nav-item mx-2"><Link to="/signin" className="nav-link text-white">REGISTER / LOGIN</Link></li>
  
              </ul>
                
            </div>
          
          </div>
           
      </nav>
      


    <section className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-5">FreshFold Membership Plans</h2>
        <div className="row">
          {plans.map((plan) => (
            <div className="col-md-4 mb-4" key={plan.id}>
              <div className="card shadow-lg h-100 border-0">
                <div className="card-body">
                  <h4 className="fw-bold">{plan.name}</h4>
                  <h3 className="text-primary mb-3">{plan.price}</h3>
                  <ul className="list-unstyled mb-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="mb-2">
                        ✅ {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="btn btn-primary">{plan.button}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  
<div className="container mt-5 mb-5">
  <div className="row" style={{gap:'100px'}}>
    <div className="col-md-5">
  <h3 className='text-light'>    Meet the Laundry Man of India!</h3>
  <h6 className='text-light'>
An IIT Bombay graduate, Arunabh founded freshfold in October 2016 with a single-minded vision to introduce the concept of laundromats in India and to organize the huge but highly unorganized, laundry segment in the country. Arunabh has been conferred with the prestigious ”Entrepreneur 35 Under 35” award by the Entrepreneur Magazine, for his bold move of ushering in the laundry revolution in India. Having built India’s largest laundry chain, Arunabh is highly regarded as a growth specialist and an expert on Franchising. A self-confessed workaholic, he is often found doting over his daughter Saanvi in his free time.
  </h6>  </div>
    <div className="col-md-5">
      <img src={aimage} className='img-fluid' alt="laundryimage" style={{borderRadius:'12px'}}/>

    </div>
  </div>
</div>
<div className="container mt-5 mb-5">
  <div className="row" style={{gap:'100px'}}>
  
    <div className="col-md-5">
      <img src={aimage1} className='img-fluid' alt="laundryimage" style={{borderRadius:'12px'}}/>

    </div>
        <div className="col-md-5">

    <h3 className='text-light'>   WOMAN BEHIND THE LAUNDRY MAN
 </h3>
  <h6 className='text-light'>
After completing her B.A. (h) Economics from Ramjas College, Delhi University, Gunjan (or GT for her colleagues) started her professional journey at a young age of 20. Curiosity is her second nature, which led her to explore many professional roles before finally finding her calling at HCL Technologies. Her career pivoted from being a Market Entry & Expansion Strategy Specialist to that of a Marketer. She has also done her Digital Marketing specialisation from MICA. At fresh fold, she wears many hats but she mostly dedicates herself to Branding, Marketing and Product Development. Personally, her learning mode is always on; she is an awesome baker and loves reading.  </h6>  </div>
  </div>
</div>
<section className="py-5 bg-success text-white text-center">
      <div className="container">
        <h2 className="fw-bold mb-3">
          Fresh Clothes, Hassle-Free! 👕✨
        </h2>
        <p className="lead mb-4">
          Schedule your laundry & dry-cleaning pick-up today and enjoy
          freshness delivered to your doorstep.
        </p>
        <Link to="/" className="btn btn-light btn-lg fw-bold px-4 py-2">
          Schedule Pick-Up Now
        </Link>
      </div>
    </section>
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="flip-right">
            <div className="footer-links">
              <h3>FRESHFOLD</h3>
              <h6>
                We at LaundryMate will save time, effort precious resources for all our delighted customers. With exciting ideas that have been spinning in our heads, we are all set to bring to you compelling and innovative services.
              </h6>
              </div>
                          <div className="footer-links">

              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/price">Price list</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Get In Touch</Link></li>
               <li><Link to="/service">Services</Link></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Terms</a></li>
                <li><a href="#">Help and Support</a></li>
                <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">No Refund Policy</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>DEVELOPERS</h3>
              <ul>
                <li><a href="#">Support</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Legal</a></li>
                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Career</a></li>

                                <li><a href="#">Terms And Conditions</a></li>

              </ul>
            </div>
 <div className="footer-links">
    <h6>
     <h3>ADDRESS </h3> <br/>
New Age Consumer Services Pvt Ltd, <br/>
3rd Floor, 86, Karthik Nagar, <br/>
Outer Ring Rd, Marathahalli <br/>
Bengaluru 560037 <br/>
<br/>
<br/>
<h3>
GET IN TOUCH </h3><br/>
Email : care@freshfold.in <br/>

Phone : 080-4748 6688 <br/>
    </h6>
  </div>
            <div className="footer-links">
              <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
              <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" className="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>FRESHFOLD &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Member;
  