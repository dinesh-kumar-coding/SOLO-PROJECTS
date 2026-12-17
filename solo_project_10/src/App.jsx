import Info from "./components/Info";
import About from "./components/About";
import Interests from "./components/Interests";
import Footer from "./components/Footer";

/* App's whole job is to say what the card is made of and in what
   order. All the actual content lives in the four files above -
   that's the "separate components" requirement. */

export default function App() {
  return (
    <main className="card">
      <Info />
      <About />
      <Interests />
      <Footer />
    </main>
  );
}
