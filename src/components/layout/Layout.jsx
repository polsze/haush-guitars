import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <div className="min-h-screen  bg-[#050505] text-[#F2F0EB]">
      <Navbar />

      <main>{children}</main>

      <Footer />
    </div>
  );
}

export default Layout;