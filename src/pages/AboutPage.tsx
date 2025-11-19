import About from "@/components/About";

const AboutPage = () => {
  return (
    <main className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold">About — Arun Kumar Chhetri</h1>
        <p className="text-muted-foreground mt-2">IT Engineer & Full Stack Developer — arunkumarchhetri.com.np</p>
      </header>

      <section className="mb-12">
        <About />
      </section>

      <section className="prose max-w-3xl mx-auto">
        <h2>Background</h2>
        <p>
          Over 15 years of professional experience in software development, system design, and IT operations. I have
          worked across industries including finance, insurance, education and healthcare delivering end-to-end
          solutions and guiding teams to successful delivery.
        </p>

        <h2>Skills & Focus</h2>
        <p>
          Core expertise includes Java, Spring Boot, .NET, React, and cloud deployments. I focus on reliable,
          maintainable systems and prioritise security and performance in production software.
        </p>
      </section>
    </main>
  );
};

export default AboutPage;
