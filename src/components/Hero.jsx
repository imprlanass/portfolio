import photo from "../assets/me.jpeg";

export default function Hero() {
  return (
    <section className="flex flex-col items-center gap-8 px-6 pb-20 pt-32 md:flex-row md:gap-14">
      <img
        src={photo}
        alt="Anass Azouz"
        className="h-48 w-48 shrink-0 rounded-full border-2 object-cover md:h-72 md:w-72"
        style={{ borderColor: "#2ee676" }}
      />
      <div className="text-center md:text-left">
        <p className="text-xl" style={{ color: "#2ee676" }}>
          Hi, I'm
        </p>
        <h1 className="text-6xl font-medium uppercase leading-none tracking-tighter md:text-8xl">
          Anass Azouz
        </h1>
        <p className="mt-4 text-lg text-gray-400">
          Web developer building clean, fast websites.
        </p>
      </div>
    </section>
  );
}
