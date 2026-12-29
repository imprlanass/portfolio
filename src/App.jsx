import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar name="Your Name" />
      <main>
        <section id="work" className="min-h-screen px-6 pt-32">
          Work
        </section>
        <section id="about" className="min-h-screen px-6 pt-32">
          About
        </section>
        <section id="contact" className="min-h-screen px-6 pt-32">
          Contact
        </section>
      </main>
    </>
  );
}
