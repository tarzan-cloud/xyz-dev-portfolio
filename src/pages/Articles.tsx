import { Link } from "react-router-dom";
import { articles } from "./articles/data";

const Articles = () => {
  return (
    <main className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold">Articles & Tutorials</h1>
        <p className="text-muted-foreground mt-2">Technical articles by Arun Kumar Chhetri</p>
      </header>

      <section className="grid gap-6 max-w-3xl mx-auto">
        {articles.map((a) => (
          <article key={a.slug} className="border p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-2">
              <Link to={`/articles/${a.slug}`} className="hover:underline">
                {a.title}
              </Link>
            </h2>
            <p className="text-sm text-muted-foreground mb-3">{a.date}</p>
            <p className="text-muted-foreground">{a.content[0]}</p>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Articles;
