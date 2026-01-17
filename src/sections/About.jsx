import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Building reusable, modular frontend components with clean and maintainable code.",
  },
  {
    icon: Rocket,
    title: "Responsive UI",
    description:
      "Creating fast, responsive, and user-friendly interfaces across devices.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working closely with backend engineers to integrate APIs and deliver complete features.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Constantly improving frontend skills through real-world projects and modern tools.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Creating <span className="font-serif italic font-normal text-white">
           thoughtful digital products
           {" "}
            </span>
           that just work.

            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a highly motivated Computer Engineering student with a strong
                passion for frontend development and building responsive,
                user-friendly web applications. I enjoy turning designs into
                functional interfaces using modern web technologies.
              </p>
              <p>
                I have hands-on experience working with React, TypeScript, and
                modern CSS frameworks to develop clean, scalable user interfaces.
                During my SIWES internship, I collaborated with backend engineers
                to integrate APIs, improve UI consistency, and enhance overall
                user experience.
              </p>
              <p>
                I’ve built projects ranging from authentication interfaces and
                to-do list applications to full portfolio websites, focusing on
                responsiveness, accessibility, and maintainable component
                architecture.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "I aim to build digital products that are intuitive, efficient,
                and enjoyable to use, while writing code that is clean,
                scalable, and easy to maintain."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
