import "../../dist/style.css";
import Intro from "./components/Intro";
import SecondSection from "./components/SecondSection";
import ThirdSection from "./components/ThirdSection";
import FourthSection from "./components/FourthSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div className="bg-two-wrapper">
        <Intro />
        <SecondSection />
        <ThirdSection />
      </div>
      <FourthSection />
      <Footer />
    </>
  );
}

export default App;
