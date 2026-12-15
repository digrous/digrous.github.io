import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from '@/components/Projects';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />

      <section
        id="contact"
        className="flex min-h-screen items-center justify-center"
      >
        <h2 className="text-4xl font-bold">Contact</h2>
      </section>
    </main>
  );
}