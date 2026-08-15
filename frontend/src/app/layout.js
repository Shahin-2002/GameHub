import Navbar from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';
import { AuthProvider } from '../context/AuthContext';
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" data-scroll-behavior="smooth">
      <body className="bg-gray-900 text-white">
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
