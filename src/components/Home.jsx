import React, { useEffect , useState} from 'react';
import heroimg from '../assets/images/i.avif';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Container, Row, Col } from "react-bootstrap";
import { FaLeaf, FaWallet, FaCheckCircle, FaShoppingBag } from "react-icons/fa";
import mimage from '../assets/images/b.webp';
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
}, []);
const stats = [
  { label: "Years of Service", value: "10+" },
  { label: "Garments Cleaned", value: "250k+" },
  { label: "Happy Customers", value: "15k+" },
  { label: "On-Time Rate", value: "98%" },
];
const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const offerEnd = new Date();
    offerEnd.setDate(offerEnd.getDate() + 3); // 3 days from now

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = offerEnd - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const offers = [
    {
      id: 1,
      title: "First Wash Free",
      desc: "Get your first laundry service absolutely free on signing up with FreshFold.",
      badge: "New",
    },
    {
      id: 2,
      title: "Festive Offer",
      desc: "Flat 30% off on saree & suit dry cleaning this festive season.",
      badge: "Limited Time",
    },
    {
      id: 3,
      title: "Refer & Earn",
      desc: "Refer a friend & both of you get ₹100 credit on your next wash.",
      badge: "Hot Deal",
    },
  ];
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    time: "",
    service: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Pickup Scheduled!\nName: ${formData.name}\nDate: ${formData.date} at ${formData.time}`);
    setFormData({
      name: "",
      phone: "",
      address: "",
      date: "",
      time: "",
      service: "",
    });
  };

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
      <div className="hero-section container-fluid img-fluid position-relative text-white text-center mt-5" 
         style={{ backgroundImage: `url(${heroimg})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh',backgroundRepeat:'no-repeat' }} 
         data-aos="flip-right">
         <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">

         <h1 className="fw-bold text-dark display-4">Welcome to FreshFold</h1>
          <p className="text-dark">
            Premium Laundry & Dry Cleaning Services – Fresh, Fast & Hassle-free
          </p>
          <Link to href="/" className="btn btn-light btn-lg mt-3">
            Schedule Pickup
          </Link>
         </div>
         </div>
      

  
  <div className="container mt-5 mb-5">
    <h4 className='text-light'>
      BEST LAUNDRY & DRY CLEANING SERVICES
    </h4>
    <img src={mimage} className='img-fluid' alt="laundryimage" style={{borderRadius:'12px'}}/>
    
  </div>
    <section className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Special Offers</h2>

        {/* Countdown Timer */}
        <div className="alert alert-warning fw-bold fs-5">
          ⏳ Hurry! Offer ends in{" "}
          <span className="text-danger">
            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
          </span>
        </div>

        <div className="row">
          {offers.map((offer) => (
            <div className="col-md-4 mb-4" key={offer.id}>
              <div className="card h-100 shadow border-0 p-3">
                <span className="badge bg-primary mb-2">{offer.badge}</span>
                <h5 className="fw-bold">{offer.title}</h5>
                <p className="text-muted">{offer.desc}</p>
                <button className="btn btn-outline-primary btn-sm mt-auto">
                  Grab Offer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>



    <section className="py-5 bg-white">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Our Vision & Mission</h2>
        <p className="text-center text-dark mb-5">
          At FreshFold, we are committed to redefining laundry & dry-cleaning
          services with eco-friendly practices, modern technology, and customer-first values.
        </p>

        <div className="row g-4">
          {/* Vision */}
          <div className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body text-center p-4">
                <h4 className="fw-bold text-success mb-3">🌍 Our Vision</h4>
                <p className="text-dark">
                  To be the most trusted laundry & dry-cleaning brand,
                  recognized for sustainability, quality service, and
                  innovation in garment care.
                </p>
              </div>
            </div>
          </div>

          {/* Mission */}
          <div className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body text-center p-4">
                <h4 className="fw-bold text-success mb-3">🎯 Our Mission</h4>
                <p className="text-dark">
                  To deliver premium, eco-friendly laundry solutions
                  that save time, protect fabrics, and provide
                  convenience for every customer — while caring for our planet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  

  

    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">📦 Schedule a Pick-Up</h2>
        <p className="text-center text-muted mb-5">
          Book your laundry pick-up in just a few clicks. We’ll come to your doorstep!
        </p>

        <div className="row justify-content-center">
          <div className="col-md-8">
            <form
              className="p-4 shadow rounded bg-white"
              onSubmit={handleSubmit}
            >
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea
                  name="address"
                  className="form-control"
                  rows="2"
                  placeholder="Pickup address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Pick-Up Date</label>
                  <input
                    type="date"
                    name="date"
                    className="form-control"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Pick-Up Time</label>
                  <input
                    type="time"
                    name="time"
                    className="form-control"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Service Type</label>
                <select
                  name="service"
                  className="form-select"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select Service --</option>
                  <option value="Laundry">Laundry</option>
                  <option value="Dry Cleaning">Dry Cleaning</option>
                  <option value="Ironing">Ironing</option>
                  <option value="Premium Care">Premium Care</option>
                </select>
              </div>

              <button type="submit" className="btn btn-success w-100 fw-bold">
                Schedule Pick-Up
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  


      <Container>
        <Row className="text-center mt-5 mb-5">
        {stats.map((stat, index) => (
          <Col md={3} sm={6} key={index}>
            <h2 className="fw-bold text-light">{stat.value}</h2>
            <p className='text-light'>{stat.label}</p>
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
  
  export default Home;
  