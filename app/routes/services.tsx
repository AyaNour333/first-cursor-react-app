import type { Route } from "./+types/services";

const services = [
  {
    icon: "💻",
    title: "Web Development",
    description:
      "Custom web applications built with modern frameworks and technologies. From frontend to backend, I create full-stack solutions tailored to your business needs.",
  },
  {
    icon: "📱",
    title: "Responsive Design",
    description:
      "Mobile-first, responsive websites that look great and function perfectly on all devices. Ensuring optimal user experience across desktops, tablets, and smartphones.",
  },
  {
    icon: "⚡",
    title: "Performance Optimization",
    description:
      "Speed optimization and performance tuning to make your website load faster and provide a smooth user experience. Improving SEO and conversion rates.",
  },
  {
    icon: "🔧",
    title: "Maintenance & Support",
    description:
      "Ongoing maintenance, bug fixes, and technical support to keep your website running smoothly. Regular updates and security patches included.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "User interface and experience design that combines aesthetics with functionality. Creating intuitive, user-friendly interfaces that engage and convert visitors.",
  },
  {
    icon: "🔌",
    title: "API Integration",
    description:
      "Seamless integration of third-party APIs and services. Connecting your application with payment gateways, social media platforms, and other essential services.",
  },
];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Services - Portfolio | Freelance Developer" },
    { name: "description", content: "Web development, responsive design, and more services I provide" },
  ];
}

export default function Services() {
  return (
    <main>
      <section id="services" className="py-12 md:py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 md:px-5">
          <h2 className="text-3xl md:text-4xl mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Services I Provide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-slate-800 p-8 rounded-xl border border-blue-500/20 shadow-lg transition-all duration-300 text-center hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/30 hover:border-purple-500/50"
              >
                <div className="text-5xl mb-4 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
                  {service.icon}
                </div>
                <h3 className="text-2xl mb-4 text-blue-400">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
