import React, { useEffect , useState} from 'react';
import { FaTshirt, FaSoap, FaTruck, FaLeaf } from "react-icons/fa";
import simage1 from '../assets/images/s1.webp';
import simage2 from '../assets/images/s2.webp';
import simage3 from '../assets/images/s3.webp';
import simage4 from '../assets/images/s4.webp';
import simage5 from '../assets/images/s5.webp';
import simage6 from '../assets/images/s6.webp';
import simage7 from '../assets/images/s7.webp';
import aimage from '../assets/images/im.webp';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Service() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const services = [
    {
      id: 1,
      icon: <FaTshirt size={40} className="text-primary mb-3" />,
      title: "Laundry & Folding",
      description:
        "Professional washing and folding services to keep your clothes fresh and neatly organized.",
    },
    {
      id: 2,
      icon: <FaSoap size={40} className="text-success mb-3" />,
      title: "Dry Cleaning",
      description:
        "Premium dry cleaning solutions for delicate fabrics and special garments.",
    },
    {
      id: 3,
      icon: <FaTruck size={40} className="text-warning mb-3" />,
      title: "Pickup & Delivery",
      description:
        "Convenient doorstep pickup and delivery, saving you time and effort.",
    },
    {
      id: 4,
      icon: <FaLeaf size={40} className="text-info mb-3" />,
      title: "Eco-Friendly Cleaning",
      description:
        "We use eco-friendly detergents and sustainable processes for a cleaner tomorrow.",
    },
  ];
    const categories = [
      { name: "Dry Clean", img: simage1 },
            { name: "Premium Laundry", img: simage2 },
      { name: "Laundry", img: simage3 },
      { name: "Stream Ironing", img: simage4 },
      { name: "Shoe Cleaning", img: simage5 },
      { name: "Bag Cleaning", img: simage6 },
      { name: "Carpet Cleaning", img: simage7 },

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
     

  
    <section className="py-5">
      <div className="container text-center">
        <h2 className="fw-bold text-light mb-5">Our Services</h2>
        <div className="row">
          {services.map((service) => (
            <div className="col-md-3 mb-4" key={service.id}>
              <div className="card h-100 shadow-sm border-0 p-4">
                {service.icon}
                <h5 className="fw-bold ">{service.title}</h5>
                <p className="text-muted">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  
<section className="py-5">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-light">Our Services</h2>
          <p className="text-light">Browse our wide range of Services</p>
        </div>

        {/* Category Grid */}
        <div className="row g-4 text-center">
          {categories.map((cat, index) => (
            <div className=" col-md-2" key={index}>
              <div className="d-flex flex-column align-items-center">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="rounded-circle mb-2"
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                    border: "3px solid #eee",
                  }}
                />
                <h6 className="fw-semibold text-light">{cat.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <div className="container mt-5 mb-5">
      <div className="row" style={{gap:'100px'}}>
<div className="col-md-5">
      <img src={aimage} className='img-fluid' alt="laundryimage" style={{borderRadius:'12px'}}/>

</div>
<div className="col-md-5 text-light">
  <h5>The laundry process at UClean begins by sorting the clothes. After sorting, similar clothes are washed together. The best detergent brands are used for washing clothes. The washing machine is then loaded by adjusting the right setting for your clothes. The freshwater rinse during the process helps in eliminating the dirt and stains from the clothes. We air-dry your clothes in anti-bacterial stainless-steel air-dryers that eliminate Direct UV rays from the sun which react with the colour pigments of your clothes and create bleaching effect. After the laundry cycle ends,High pressure vacuum steam iron is done for that perfect finishing . As per CDC and WHO, steam sterilization is best and safest way to sanitize your clothes.
</h5>
</div>
      </div>
    </div>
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
  
  export default Service;
  