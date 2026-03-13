import Link from 'next/link'

function Faq() {
  return (
    <>
      {/* Pre-Header */}
      <div className="pre-header" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-sm-9">
              <div className="left-info">
                <ul>
                  <li><a href="#"><i className="fa fa-phone"></i>+000 1234 5678</a></li>
                  <li><a href="#"><i className="fa fa-envelope"></i>infocompany@email.com</a></li>
                  <li><a href="#"><i className="fa fa-map-marker"></i>St. London 54th Bull</a></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-sm-3">
              <div className="social-icons">
                <ul>
                  <li><a href="#"><i className="fab fa-facebook"></i></a></li>
                  <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
                  <li><a href="#"><i className="fab fa-google-plus"></i></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="header-area header-sticky">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                {/* ✅ Fix 1: removed logo import, use public path */}
                <Link href="/" className="logo">
                  <img src="/images/logo.png" alt="logo" style={{ maxWidth: "112px" }} />
                </Link>

                {/* ✅ Fix 2: use Next.js Link */}
                <ul className="nav">
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/faq">FAQs</Link></li>
                  <li><Link href="/about">About Us</Link></li>
                  <li><Link href="/contact">Contact</Link></li>
                </ul>
                <a className="menu-trigger">
                  <span>Menu</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Page Heading */}
      <div className="page-heading">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 align-self-center">
              <div className="caption header-text">
                <h6>SEO DIGITAL AGENCY</h6>
                <div className="line-dec"></div>
                <h4>Most Frequently Asked <em>Questions</em> Here <em>?</em></h4>
              </div>
            </div>
            <div className="col-lg-5">
              {/* ✅ Fix 3: removed import, use public path */}
              <img src="/images/faqs-image.jpg" alt="faqs" />
            </div>
          </div>
        </div>
      </div>

      {/* Happy Steps */}
      <div className="happy-steps">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h2>Our 4 Steps To Success &amp; Happy Clients</h2>
            </div>
            <div className="col-lg-12">
              <div className="steps">
                <div className="row">
                  <div className="col-lg-3">
                    <div className="item">
                      {/* ✅ Fix 4: maxWidth and borderRadius camelCase */}
                      <img src="/images/services-01.jpg" alt="" style={{ maxWidth: "66px", borderRadius: "50%", margin: "0" }} />
                      <h4>Project Introduction</h4>
                    </div>
                  </div>
                  <div className="col-lg-3">
                    <div className="item">
                      <img src="/images/services-02.jpg" alt="" style={{ maxWidth: "66px", borderRadius: "50%", margin: "0" }} />
                      <h4>Work Development</h4>
                    </div>
                  </div>
                  <div className="col-lg-3">
                    <div className="item">
                      <img src="/images/services-03.jpg" alt="" style={{ maxWidth: "66px", borderRadius: "50%", margin: "0" }} />
                      <h4>Data Analysis</h4>
                    </div>
                  </div>
                  <div className="col-lg-3">
                    <div className="item last-item">
                      <img src="/images/services-04.jpg" alt="" style={{ maxWidth: "66px", borderRadius: "50%", margin: "0" }} />
                      <h4>Project Finishing</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Most Asked */}
      <div className="most-asked section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <h2>Most <em>Frequently</em> Asked <span>Questions</span> ?</h2>
                <div className="line-dec"></div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers.</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-6">
              <div className="accordions is-first-expanded">
                <article className="accordion">
                  <div className="accordion-head">
                    <span>Sartorial Butcher Humblebrag</span>
                    <span className="icon">
                      <i className="icon fa fa-chevron-right"></i>
                    </span>
                  </div>
                  <div className="accordion-body">
                    <div className="content">
                      <p>Tale is the best SEO agency website template using Bootstrap v5.2.2 CSS for your company.</p>
                    </div>
                  </div>
                </article>
                <article className="accordion">
                  <div className="accordion-head">
                    <span>Jean Shorts Microdosing</span>
                    <span className="icon">
                      <i className="icon fa fa-chevron-right"></i>
                    </span>
                  </div>
                  <div className="accordion-body">
                    <div className="content">
                      <p>You are free to use this template for any purpose. You are not allowed to redistribute the downloadable ZIP file of Tale SEO Template on any other template website.</p>
                    </div>
                  </div>
                </article>
                <article className="accordion">
                  <div className="accordion-head">
                    <span>Waistcoat Aesthetic Polaroid</span>
                    <span className="icon">
                      <i className="icon fa fa-chevron-right"></i>
                    </span>
                  </div>
                  <div className="accordion-body">
                    <div className="content">
                      <p>Semiotics blog cray letterpress lo-fi vexillologist before they sold out swag YOLO schlitz.</p>
                    </div>
                  </div>
                </article>
                <article className="accordion">
                  <div className="accordion-head">
                    <span>Dolores Accordion HTML5</span>
                    <span className="icon">
                      <i className="icon fa fa-chevron-right"></i>
                    </span>
                  </div>
                  <div className="accordion-body">
                    <div className="content">
                      <p>Pickled succulents bitters belly direct trade, shaman iceland raw denim kombucha cray offal.</p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="get-free-quote">
                <form id="free-quote" method="post" role="search" action="#">
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="section-heading">
                        <h2>Get a <em>Free Quote</em> Now</h2>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <input type="email" name="email" id="email" pattern="[^ @]*@[^ @]*" placeholder="Your E-mail" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        {/* ✅ Fix 5: autoComplete camelCase, type="text" */}
                        <input type="text" name="website" id="website" placeholder="Website URL" autoComplete="on" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <input type="tel" name="phone-number" id="phone-number" placeholder="Phone Number" autoComplete="on" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <input type="text" name="full-name" id="full-name" placeholder="Full Name" autoComplete="on" />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <button type="submit" id="form-submit" className="orange-button">
                          Get Your Free Quote
                        </button>
                      </fieldset>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <h4>Are You Ready To Work &amp; Develop With Us?<br />Don't Hesitate &amp; Contact Us!</h4>
            </div>
            <div className="col-lg-4">
              <div className="main-button">
                {/* ✅ Fix 6: use Next.js Link */}
                <Link href="/contact">Contact Us Now!</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Faq