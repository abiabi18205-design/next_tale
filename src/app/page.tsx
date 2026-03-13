import Link from 'next/link'

function Home() {
  return (
    <>
      <div className="page-heading">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 align-self-center">
              <div className="caption header-text">
                <h6>SEO DIGITAL AGENCY</h6>
                <div className="line-dec"></div>
                <h4>Discover More <em>About Us</em></h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod tempor incididunt ut labore et dolore.</p>
                <div className="main-button"><a href="#">Discover More</a></div>
                <span>or</span>
                <div className="second-button"><a href="#">Check our FAQs</a></div>
              </div>
            </div>
            <div className="col-lg-5 align-self-center">
              {/* ✅ Fix: use public folder path */}
              <img src="/images/about-us-image.jpg" alt="img" />
            </div>
          </div>
        </div>
      </div>

      <div className="video-info section">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="video-thumb">
                <img src="/images/video-thumb.jpg" alt="img" />
                <a href="http://youtube.com" target="_blank"><i className="fa fa-play"></i></a>
              </div>
            </div>
            <div className="col-lg-6 align-self-center">
              <div className="section-heading">
                <h2>Detailed Information On What We Do &amp; Who We Are</h2>
                <div className="line-dec"></div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod tempor incididunt ut labore et dolore dolor.</p>
              </div>
              <div className="skills">
                <div className="skill-slide marketing">
                  <div className="fill"></div>
                  <h6>SEO Marketing</h6>
                  <span>90%</span>
                </div>
                <div className="skill-slide digital">
                  <div className="fill"></div>
                  <h6>Digital Marketing</h6>
                  <span>80%</span>
                </div>
                <div className="skill-slide media">
                  <div className="fill"></div>
                  <h6>Social Media Management</h6>
                  <span>95%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="happy-clients section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <h2>Our 4 Steps <em>To Success</em> &amp; <span>Happy Clients</span></h2>
                <div className="line-dec"></div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers.</p>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="naccs">
                <div className="tabs">
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="menu">
                        <div className="active"><span>Project Introduction</span></div>
                        <div><span>Work Development</span></div>
                        <div><span>Data Analysis</span></div>
                        <div className="last-item"><span>Project Finishing</span></div>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <ul className="nacc">
                        <li className="active">
                          <div>
                            <div className="row">
                              <div className="col-lg-7">
                                <h4>Best CSS Templates for you</h4>
                                <div className="line-dec"></div>
                                <p>Tale is the best SEO agency website template using Bootstrap v5.2.2 CSS for your company.</p>
                                <div className="info">
                                  <span>Website Design</span>
                                  <span>User Interface</span>
                                  <span>User Experience</span>
                                  <span className="last-span">Digital Agency</span>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod.</p>
                              </div>
                              <div className="col-lg-5 align-self-center">
                                {/* ✅ Fix: same image used for all 4 tabs */}
                                <img src="/images/happyclient-01.jpg" alt="img" />
                              </div>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div>
                            <div className="row">
                              <div className="col-lg-7">
                                <h4>Detailed Information On What We Do</h4>
                                <div className="line-dec"></div>
                                <p>You are free to use this template for any purpose.</p>
                                <div className="info">
                                  <span>HTML CSS</span>
                                  <span>Bootstrap 5</span>
                                  <span>TemplateMo</span>
                                  <span className="last-span">Development</span>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod.</p>
                              </div>
                              <div className="col-lg-5 align-self-center">
                                <img src="/images/happyclient-01.jpg" alt="img" />
                              </div>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div>
                            <div className="row">
                              <div className="col-lg-7">
                                <h4>Responsive HTML CSS Templates</h4>
                                <div className="line-dec"></div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod.</p>
                                <div className="info">
                                  <span>SEO Trend</span>
                                  <span>Digital Agency</span>
                                  <span>Best Template</span>
                                  <span className="last-span">Development</span>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod.</p>
                              </div>
                              <div className="col-lg-5 align-self-center">
                                <img src="/images/happyclient-01.jpg" alt="img" />
                              </div>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div>
                            <div className="row">
                              <div className="col-lg-7">
                                <h4>Detailed Information about SEO Techniques</h4>
                                <div className="line-dec"></div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod.</p>
                                <div className="info">
                                  <span>Data Analysis</span>
                                  <span>SEO Trend</span>
                                  <span>Templates</span>
                                  <span className="last-span">Research</span>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod.</p>
                              </div>
                              <div className="col-lg-5 align-self-center">
                                <img src="/images/happyclient-01.jpg" alt="img" />
                              </div>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="cta section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <h4>Are You Ready To Work &amp; Develop With Us?<br />Don't Hesitate &amp; Contact Us!</h4>
            </div>
            <div className="col-lg-4">
              <div className="main-button">
                {/* ✅ Fix: use Next.js Link */}
                <Link href="/contact">Contact Us Now!</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home