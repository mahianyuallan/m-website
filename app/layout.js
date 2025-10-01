import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AgeGate from '../components/AgeGate'

export const metadata = {
  title: "Mizizi — For baddies and boys who sip with pride",
  description: "Mizizi reimagines Muratina... (short brand line)"
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900">
        <AgeGate />
        <Header />
        <main className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
