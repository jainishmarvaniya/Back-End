import Navbar from "./Navbar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
            <Navbar />

              <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
