import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio - Freelance Developer" },
    { name: "description", content: "Building modern web solutions that drive business growth" },
  ];
}

export default function Home() {
  return (
    <main>
      <section
        id="home"
        className="bg-gradient-to-br from-blue-900 via-purple-800 to-purple-900 text-white py-16 md:py-24 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.3),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(139,92,246,0.3),transparent_50%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 md:px-5 relative z-10">
          <h1 className="text-3xl md:text-5xl mb-4 animate-[fadeInUp_0.8s_ease] drop-shadow-lg">
            Hi, I'm a Freelance Developer
          </h1>
          <p className="text-base md:text-xl opacity-95 animate-[fadeInUp_1s_ease] text-indigo-100">
            Building modern web solutions that drive business growth
          </p>
        </div>
      </section>
    </main>
  );
}
