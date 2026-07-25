import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import ScrollToTop from "./components/common/ScrollToTop";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;