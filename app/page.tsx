import Hero from "@/components/Hero";
import About from "@/components/About";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />

      <section
        id="experience"
        className="flex min-h-screen items-center justify-center"
      >
        <h2 className="text-4xl font-bold">Experience</h2>
      </section>

      <section
        id="projects"
        className="flex min-h-screen items-center justify-center"
      >
        <h2 className="text-4xl font-bold">Projects</h2>
      </section>

      <section
        id="contact"
        className="flex min-h-screen items-center justify-center"
      >
        <h2 className="text-4xl font-bold">Contact</h2>
      </section>
    </main>
  );
}