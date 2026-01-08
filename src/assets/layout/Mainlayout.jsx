import { Outlet } from "react-router";
import Navbar from "../../components/Navbar";
import Container from "../../components/Container";
import Footer from "../../components/Footer";


function Mainlayout() {
  return (
    <Container>
      <Navbar />
      <Outlet />
      <Footer/>
    </Container>
  );
}

export default Mainlayout;
