import React, { useEffect , useState} from 'react';
import aimage from '../assets/images/aa.jpg';
import a1image from '../assets/images/a.webp';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaTshirt, FaLeaf, FaClock, FaTruck, FaUsers } from "react-icons/fa";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const perks = [
  {
    icon: <FaTshirt className="text-primary mb-3" size={32} />,
    title: "Expert Garment Care",
    desc: "Advanced dry cleaning and laundry processes for delicate, formal, and daily wear.",
  },
  {
    icon: <FaLeaf className="text-success mb-3" size={32} />,
    title: "Eco-Friendly",
    desc: "Skin-safe solvents and water-saving methods that are gentle on the environment.",
  },
  {
    icon: <FaClock className="text-warning mb-3" size={32} />,
    title: "Fast Turnaround",
    desc: "Same-day and next-day options so your schedule never skips a beat.",
  },
  {
    icon: <FaTruck className="text-danger mb-3" size={32} />,
    title: "Pickup & Delivery",
    desc: "Doorstep convenience with real-time updates from pickup to drop-off.",
  },
];



const timeline = [
  { year: "2015", title: "Humble Beginnings", text: "Started as a family-run boutique cleaner with a single press machine." },
  { year: "2018", title: "Doorstep Service", text: "Launched pickup & delivery across the city for hassle-free care." },
  { year: "2021", title: "Greener Processes", text: "Upgraded to eco-friendly solvents and energy-efficient equipment." },
  { year: "2024", title: "Smart Tracking", text: "Introduced order tracking and SMS updates for every customer." },
];

const team = [
  { name: "Riya Kapoor", role: "Store Lead", quote: "Every garment tells a story—our job is to keep it fresh." },
  { name: "Aditya Mehta", role: "Operations", quote: "Precision and punctuality are our daily rituals." },
  { name: "Neha Sharma", role: "Customer Care", quote: "We’re here to make laundry the easiest part of your week." },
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
      <div className="container mt-5 mb-5">
<img src={aimage} className='img-fluid' alt="laundryimage" style={{borderRadius:'12px'}}/>
      </div>
      <div className="container">
        <div className="row" style={{gap:'100px'}}>
          <div className="col-md-5">
            <img src={a1image} className='img-fluid' alt="laundryimage" style={{borderRadius:'12px'}}/>

          </div>
          <div className="col-md-5">
            <h2 className='text-success'>
ABOUT US
            </h2>
            <p className='text-light'>
 At FRESHFOLD, we believe your clothes deserve the same care and attention you give yourself. 
         
            With years of experience, we deliver spotless, fresh, and perfectly pressed garments every time.
            But none of these commercials talked about the hours of hard work required to get that blinding whiteness. Do the words ‘enzyme soak’, hot water cleaning’, ‘bluing’ ring a bell? How we wish maintaining our white clothes was easy as watching those commercials. With UClean, it is Easier!

we bring the best-in-class Laundry, Dry Cleaning and Home Cleaning Services at your doorstep!

freshfold operates a network of over 700+ mini laundromats across 200+ cities, making it the Largest Laundry & Dry-Cleaning Chain in India. Your nearest UClean store offers live laundry, steam ironing and dry-cleaning services, with freehome pick & drop, and a promise to deliver your clothes in less than 24 hours*.
          </p>
            
          </div>
        </div>
      </div>
     


    <Container className="py-5">
      {/* Intro */}
     

      {/* Perks */}
      <Row className="mb-5">
        {perks.map((perk, index) => (
          <Col md={3} sm={6} className="mb-4" key={index}>
            <Card className="h-100 shadow-sm text-center p-3">
              {perk.icon}
              <Card.Title>{perk.title}</Card.Title>
              <Card.Text>{perk.desc}</Card.Text>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Stats */}
    

      {/* Timeline */}
      <Row className="mb-5">
        <Col>
          <h2 className="fw-bold text-center text-light mb-4">Our Journey</h2>
          {timeline.map((event, index) => (
            <div key={index} className="mb-3">
              <h5 className="fw-bold text-light">{event.year} – {event.title}</h5>
              <p className='text-light'>{event.text}</p>
            </div>
          ))}
        </Col>
      </Row>

      {/* Team */}
      <Row className="mb-5 text-center">
        <h2 className="fw-bold text-light mb-4">Meet Our Team</h2>
        {team.map((member, index) => (
          <Col md={4} sm={6} className="mb-4" key={index}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <FaUsers size={32} className="text-primary mb-3" />
                <Card.Title>{member.name}</Card.Title>
                <Card.Subtitle className="text-dark mb-2">{member.role}</Card.Subtitle>
                <Card.Text><em>“{member.quote}”</em></Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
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
  
  export default About;
  