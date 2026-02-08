import type { Route } from "./+types/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About - Portfolio | Freelance Developer" },
    { name: "description", content: "Learn more about me and my expertise in web development" },
  ];
}

export default function About() {
  return (
    <main>
      <section id="bio" className="py-12 md:py-20 bg-slate-800">
        <div className="max-w-6xl mx-auto px-4 md:px-5">
          <h2 className="text-3xl md:text-4xl mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="max-w-3xl mx-auto">
            <div>
              <p className="mb-6 text-lg leading-relaxed text-slate-300 text-justify md:text-left">
                I'm a passionate freelance developer with expertise in creating innovative digital
                solutions. With years of experience in web development, I specialize in building
                responsive, user-friendly applications that meet client needs and exceed
                expectations.
              </p>
              <p className="mb-6 text-lg leading-relaxed text-slate-300 text-justify md:text-left">
                My approach combines technical excellence with creative problem-solving. I work
                closely with clients to understand their vision and transform ideas into
                functional, scalable, and maintainable code. Whether it's a simple website or a
                complex web application, I bring dedication and attention to detail to every
                project.
              </p>
              <p className="mb-6 text-lg leading-relaxed text-slate-300 text-justify md:text-left">
                When I'm not coding, I stay updated with the latest technologies and industry
                trends to ensure I deliver cutting-edge solutions. I believe in writing clean,
                efficient code and following best practices to create products that stand the
                test of time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
