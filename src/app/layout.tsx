import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import '../../public/css/templatemo-tale-seo-agency.css'
import '../../public/css/animate.css'
import '../../public/css/owl.css'
import '../../public/css/flex-slider.css'
import './globals.css'
import Navbar from './components/navbar'

export const metadata = {
  title: 'Next Tale',
  description: 'Next Tale App',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}