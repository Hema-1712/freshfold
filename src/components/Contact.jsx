import React, { useEffect , useState} from 'react';
  import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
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
    


    <Container className="py-5">
      {/* Title */}
      <Row className="text-center mb-5">
        <Col>
          <h1 className="fw-bold text-light">Contact Us</h1>
          <p className="text-light">
            We’d love to hear from you! Reach out for inquiries, pickup requests, or feedback.
          </p>
        </Col>
      </Row>

      <Row>
        {/* Contact Info */}
        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm text-center p-3">
            <FaMapMarkerAlt size={30} className="text-danger mb-2" />
           <h3>ADDRESS </h3> <br/>
New Age Consumer Services Pvt Ltd, <br/>
3rd Floor, 86, Karthik Nagar, <br/>
Outer Ring Rd, Marathahalli <br/>
Bengaluru 560037 <br/>
<br/>
<br/>

          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm text-center p-3">
            <FaPhoneAlt size={30} className="text-success mb-2" />
            <h5>Call Us</h5>
            <h3>
GET IN TOUCH </h3><br/>
Email : care@freshfold.in <br/>

Phone : 080-4748 6688 <br/>
            <p>+91 98765 43210</p>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm text-center p-3">
            <FaEnvelope size={30} className="text-primary mb-2" />
            <h5>Email Us</h5>
            <p>support@freshfold.com</p>
          </Card>
        </Col>
      </Row>

      {/* Contact Form */}
      <Row className="mt-5">
        <Col md={6} className="mb-4">
          <h3 className="fw-bold mb-3">Send Us a Message</h3>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control type="text" placeholder="Enter your phone number" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={4} placeholder="Write your message..." required />
            </Form.Group>

            <Button variant="primary" type="submit">
              Send Message
            </Button>
          </Form>
        </Col>

        {/* Map */}
        <Col md={6}>
          <h3 className="fw-bold mb-3">Find Us</h3>
          <div className="ratio ratio-16x9">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.971213076229!2d77.209021!3d28.613939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd7d5b1d1dfb%3A0xa90c2f2dbf65b1a1!2sConnaught%20Place%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1618901234567!5m2!1sen!2sin"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Dry Cleaners Location"
            ></iframe>
          </div>
        </Col>
      </Row>
    </Container>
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
  
  export default Contact;
  