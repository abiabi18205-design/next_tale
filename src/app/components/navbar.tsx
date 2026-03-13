import Link from 'next/link'

// ✅ Fix 1: CSS files must be imported in layout.tsx not here
// ✅ Fix 2: removed react-router-dom (not used in Next.js)
// ✅ Fix 3: removed logo import, use public path

function Navbar() {
  return (
    <>
      {/* Pre-Header */}
      <div className="pre-header" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-sm-9">
              <div className="left-info">
                <ul>
                  <li><a href="#"><i className="fa fa-phone"></i> +000 1234 5678</a></li>
                  <li><a href="#"><i className="fa fa-envelope"></i> infocompany@email.com</a></li>
                  <li><a href="#"><i className="fa fa-map-marker"></i> St. London 54th Bull</a></li>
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
                {/* ✅ Fix 4: use Next.js Link + public image path */}
                <Link href="/" className="logo">
                  <img src="/images/logo.png" alt="Logo" style={{ maxWidth: "112px" }} />
                </Link>

                {/* ✅ Fix 5: use Next.js Link for all menu items */}
                <ul className="nav">
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/faq">FAQs</Link></li>
                  <li><Link href="/about">About Us</Link></li>
                  <li><Link href="/contact">Contact</Link></li>
                </ul>
                <a href="#" className="menu-trigger">
                  <span>Menu</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar