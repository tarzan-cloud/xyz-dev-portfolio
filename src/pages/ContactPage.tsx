import Contact from "@/components/Contact";

const ContactPage = () => {
  return (
    <main className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold">Contact — Arun Kumar Chhetri</h1>
        <p className="text-muted-foreground mt-2">Get in touch via email or phone — arunkumarchhetri.com.np</p>
      </header>

      <section>
        <Contact />
      </section>
    </main>
  );
};

export default ContactPage;
