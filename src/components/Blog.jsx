import React, { useEffect , useState} from 'react';
import bimage1 from '../assets/images/b2.avif';
import bimage2 from '../assets/images/b1.avif';
import bimage3 from '../assets/images/b3.avif';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const blogs = [
    {
      id: 1,
      title: "Top 5 Laundry Hacks for Busy People",
      date: "August 25, 2025",
      author: "FreshFold Team",
      excerpt:
        "Discover quick and effective laundry hacks to save time and keep your clothes fresher for longer...",
      image: bimage1,
    },
    {
      id: 2,
      title: "Eco-Friendly Fabric Care Tips",
      date: "August 20, 2025",
      author: "FreshFold Experts",
      excerpt:
        "Learn how to care for your clothes sustainably with our eco-friendly fabric washing techniques...",
      image: bimage2,
    },
    {
      id: 3,
      title: "Why Professional Dry Cleaning Matters",
      date: "August 10, 2025",
      author: "FreshFold",
      excerpt:
        "Professional dry cleaning doesn’t just clean – it extends the life of your premium outfits...",
      image: bimage3,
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
     
  
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="fw-bold text-center mb-5">FreshFold Blog</h2>
        <div className="row">
          {/* Blog Posts */}
          <div className="col-md-8">
            {blogs.map((blog) => (
              <div className="card mb-4 shadow-sm border-0" key={blog.id}>
                <img
                  src={blog.image}
                  className="img-fluid"
                  alt={blog.title}
                />
                <div className="card-body">
                  <h4 className="card-title">{blog.title}</h4>
                  <p className="text-muted small mb-2">
                    {blog.date} | By {blog.author}
                  </p>
                  <p className="card-text">{blog.excerpt}</p>
                  <a href="#" className="btn btn-outline-primary btn-sm">
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="col-md-4">
            <div className="card mb-4 shadow-sm border-0">
              <div className="card-body">
                <h5 className="fw-bold mb-3">Categories</h5>
                <ul className="list-unstyled">
                  <li><a href="#">Laundry Tips</a></li>
                  <li><a href="#">Fabric Care</a></li>
                  <li><a href="#">Dry Cleaning</a></li>
                  <li><a href="#">Eco-Friendly</a></li>
                  <li><a href="#">FreshFold News</a></li>
                </ul>
              </div>
            </div>

            <div className="card mb-4 shadow-sm border-0">
              <div className="card-body">
                <h5 className="fw-bold mb-3">Recent Posts</h5>
                <ul className="list-unstyled">
                  {blogs.slice(0, 3).map((blog) => (
                    <li key={blog.id} className="mb-2">
                      <a href="#">{blog.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="fw-bold mb-3">Stay Updated</h5>
                <p>Subscribe to our newsletter for the latest laundry tips.</p>
                <input
                  type="email"
                  className="form-control mb-2"
                  placeholder="Enter your email"
                />
                <button className="btn btn-primary btn-sm w-100">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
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
  
  export default Blog;
  