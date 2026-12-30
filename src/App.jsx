import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

const SECTIONS = ["Work", "About", "Contact"];

export default function App() {
  return (
    <>
      <Navbar name="Anass Azouz" />

      {/* soft green glow so the glass has something to blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <div className="absolute -right-20 top-10 h-96 w-96 rounded-full bg-[#2ee676]/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/4 h-80 w-80 rounded-full bg-[#2ee676]/10 blur-3xl" />
      </div>

      <Sidebar />

      <main className="px-6 lg:mr-96">
        {SECTIONS.map((title) => (
          <section
            key={title}
            id={title.toLowerCase()}
            className="min-h-screen pt-28"
          >
            <h2 className="text-5xl font-medium uppercase tracking-tighter">
              {title}
            </h2>
          </section>
        ))}
      </main>
    </>
  );
}
