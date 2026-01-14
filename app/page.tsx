import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-black dark:via-zinc-950 dark:to-black font-sans">
      
      {/* Animated Background Circle */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full border border-zinc-300 dark:border-zinc-700 animate-spin-slow opacity-40" />
      <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-black/5 dark:bg-white/5 animate-float" />

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        
        {/* Logo / Icon */}
        <Image
          src="/next.svg"
          alt="Brayce Dominic"
          width={90}
          height={90}
          className="mb-8 dark:invert animate-fade-in"
        />

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white animate-slide-up">
          Welcome to the World of <br />
          <span className="bg-gradient-to-r from-black to-zinc-600 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent">
            Innovation
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 max-w-2xl text-lg md:text-xl text-zinc-600 dark:text-zinc-400 animate-slide-up delay-150">
          Crafted by <span className="font-semibold text-black dark:text-white">Brayce Dominic</span> —  
          a software engineer building scalable, impactful, and future-ready digital products.
        </p>

        {/* Links */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-slide-up delay-300">
          <a
            href="https://github.com/braycedominic"
            target="_blank"
            className="rounded-full bg-black px-8 py-4 text-white font-medium transition hover:scale-105 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            GitHub Repository
          </a>

          <a
            href="https://braycedominic.vercel.app"
            target="_blank"
            className="rounded-full border border-zinc-300 px-8 py-4 text-black font-medium transition hover:scale-105 hover:bg-zinc-100 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900"
          >
            Portfolio Website
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-6 w-full text-center text-sm text-zinc-500 dark:text-zinc-400">
        © {new Date().getFullYear()} Brayce Dominic — Innovating the Future
      </footer>

      {/* Animations */}
      <style jsx>{`
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fadeIn 1.2s ease forwards;
        }
        .animate-slide-up {
          animation: slideUp 1s ease forwards;
        }
        .delay-150 {
          animation-delay: 0.15s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}