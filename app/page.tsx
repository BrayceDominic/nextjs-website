import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      {/* Navbar */}
      <header className="flex items-center justify-between px-10 py-6 max-w-6xl mx-auto">
        <h1 className="text-xl font-bold text-black dark:text-white">
          Nova Agency
        </h1>
        <nav className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          <a href="#services" className="hover:text-black dark:hover:text-white">Services</a>
          <a href="#about" className="hover:text-black dark:hover:text-white">About</a>
          <a href="#contact" className="hover:text-black dark:hover:text-white">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-24 max-w-4xl mx-auto">
        <Image
          src="/next.svg"
          alt="Agency Logo"
          width={120}
          height={40}
          className="mb-6 dark:invert"
        />

        <h2 className="text-4xl font-bold leading-tight text-black dark:text-white">
          We Build Digital Products <br /> That Grow Businesses
        </h2>

        <p className="mt-6 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          Nova Agency helps startups and companies design, build, and scale
          modern web and mobile applications.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#contact"
            className="rounded-full bg-black px-6 py-3 text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Get Started
          </a>
          <a
            href="#services"
            className="rounded-full border border-zinc-300 px-6 py-3 text-black hover:bg-zinc-100 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900"
          >
            Our Services
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="px-6 py-20 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-semibold text-center text-black dark:text-white">
            What We Do
          </h3>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {[
              {
                title: "Web Development",
                desc: "Fast, responsive, and scalable websites using modern technologies.",
              },
              {
                title: "Mobile Apps",
                desc: "Cross-platform mobile apps with great user experience.",
              },
              {
                title: "UI/UX Design",
                desc: "Clean, intuitive designs focused on users and business goals.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800"
              >
                <h4 className="text-lg font-semibold text-black dark:text-white">
                  {service.title}
                </h4>
                <p className="mt-3 text-zinc-600 dark:text-zinc-400">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-semibold text-black dark:text-white">
            About Nova Agency
          </h3>
          <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400">
            We are a small team of designers and developers passionate about
            creating impactful digital solutions. We focus on quality,
            performance, and long-term success.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="px-6 py-20 bg-black text-white dark:bg-white dark:text-black"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-semibold">Let’s Work Together</h3>
          <p className="mt-4 text-lg opacity-80">
            Have a project in mind? Let’s build something great.
          </p>

          <a
            href="mailto:hello@novaagency.com"
            className="inline-block mt-8 rounded-full bg-white px-8 py-3 text-black font-medium hover:bg-zinc-200 dark:bg-black dark:text-white dark:hover:bg-zinc-800"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        © {new Date().getFullYear()} Nova Agency. All rights reserved.
      </footer>
    </div>
  );
}
