import { useParams, Link } from "react-router-dom";
import { articles } from "./articles/data";

const ArticleView = () => {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <main className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12 prose">
        <h1>Article not found</h1>
        <p>
          Return to <Link to="/articles">Articles</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12 prose">
      <article>
        <header>
          <h1>{article.title}</h1>
          <p className="text-sm text-muted-foreground">{article.date}</p>
        </header>
        {article.content.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <footer className="mt-6">
          <Link to="/articles" className="text-primary hover:underline">← Back to articles</Link>
        </footer>
      </article>
    </main>
  );
};

export default ArticleView;
