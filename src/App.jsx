import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar name="imprlanass" />
      <main>
        <section className="flex min-h-screen flex-col justify-end px-6 pb-16">
          <p style={{ color: "#2ee676" }}>Hi, I'm Anass Azouz</p>
          <h1 className="text-6xl font-medium uppercase tracking-tighter md:text-9xl">
            Web developer
          </h1>
        </section>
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
