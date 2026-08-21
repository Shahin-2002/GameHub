import Navbar from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';
import PageViewTracker from '../components/ui/PageViewTracker';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" data-scroll-behavior="smooth">
      <body className="bg-transparent text-slate-100 min-h-screen relative selection:bg-green-500 selection:text-black">
        <ThemeProvider>
          <AuthProvider>
            <PageViewTracker />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
