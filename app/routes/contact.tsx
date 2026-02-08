import type { Route } from "./+types/contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact - Portfolio | Freelance Developer" },
    { name: "description", content: "Get in touch for freelance projects" },
  ];
}

export default function Contact() {
  return (
    <main>
      <section id="contact" className="py-12 md:py-20 bg-slate-800 text-center">
        <div className="max-w-6xl mx-auto px-4 md:px-5">
          <h2 className="text-3xl md:text-4xl mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Ready to start your project? Let's discuss how I can help bring your ideas to life.
          </p>
          <div className="mt-8">
            <p className="text-lg text-blue-400 font-medium mb-2">
              Email: developer@example.com
            </p>
            <p className="text-lg text-slate-400">Available for freelance projects</p>
          </div>
        </div>
      </section>
    </main>
  );
}
