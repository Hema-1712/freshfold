import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Price() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
    const [activeTab, setActiveTab] = useState("laundry");

  const categories = {
    laundry: [
      { service: "Shirt (Wash & Iron)", price: "₹50" },
      { service: "Trousers", price: "₹70" },
      { service: "Kurta", price: "₹60" },
      { service: "Jeans", price: "₹80" },
    ],
    drycleaning: [
      { service: "Suit (2-piece)", price: "₹250" },
      { service: "Saree (Silk)", price: "₹300" },
      { service: "Jacket", price: "₹180" },
      { service: "Blazer", price: "₹220" },
    ],
    household: [
      { service: "Curtains (per kg)", price: "₹120" },
      { service: "Blanket / Quilt", price: "₹200" },
      { service: "Pillow Cover", price: "₹30" },
      { service: "Bedsheet", price: "₹80" },
    ],
  };
  const faqs = [
    {
      id: 1,
      question: "How does FreshFold laundry service work?",
      answer:
        "Simply schedule a pickup, we collect your clothes, clean them, and deliver them back fresh and folded at your doorstep.",
    },
    {
      id: 2,
      question: "Do you offer same-day delivery?",
      answer:
        "Yes, our Elite members enjoy same-day delivery. Standard customers can opt for 24–48 hour turnaround.",
    },
    {
      id: 3,
      question: "Are your detergents eco-friendly?",
      answer:
        "Absolutely! We use eco-friendly detergents and sustainable cleaning methods to protect both clothes and the environment.",
    },
    {
      id: 4,
      question: "Do you handle delicate fabrics?",
      answer:
        "Yes, our dry cleaning experts specialize in handling delicate fabrics like silk, wool, and designer wear.",
    },
    {
      id: 5,
      question: "Is there a minimum order for pickup?",
      answer:
        "No minimum order is required. You can schedule a pickup for even a single garment.",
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
      <div className="container">
        <h2 className="fw-bold text-center mb-5">FreshFold Price List</h2>

        {/* Tabs */}
        <ul className="nav nav-tabs justify-content-center mb-4">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "laundry" ? "active" : ""}`}
              onClick={() => setActiveTab("laundry")}
            >
              Laundry
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "drycleaning" ? "active" : ""}`}
              onClick={() => setActiveTab("drycleaning")}
            >
              Dry Cleaning
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "household" ? "active" : ""}`}
              onClick={() => setActiveTab("household")}
            >
              Household
            </button>
          </li>
        </ul>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-bordered table-striped text-center">
            <thead className="table-dark">
              <tr>
                <th>Service</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {categories[activeTab].map((item, index) => (
                <tr key={index}>
                  <td>{item.service}</td>
                  <td>{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center mt-3 text-muted">
          *Prices may vary depending on fabric type and service requirements.
        </p>
      </div>
    </section>


  
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="fw-bold text-center mb-5">Frequently Asked Questions</h2>
        <div className="accordion" id="faqAccordion">
          {faqs.map((faq) => (
            <div className="accordion-item" key={faq.id}>
              <h2 className="accordion-header" id={`heading${faq.id}`}>
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${faq.id}`}
                  aria-expanded="false"
                  aria-controls={`collapse${faq.id}`}
                >
                  {faq.question}
                </button>
              </h2>
              <div
                id={`collapse${faq.id}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${faq.id}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Button */}
        <div className="text-center mt-4">
          <p className="text-muted mb-2">Didn’t find your answer?</p>
          <Link to="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>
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
  
  export default Price;
  