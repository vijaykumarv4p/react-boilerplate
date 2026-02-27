import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="card">
      <h2>404 - Page not found</h2>
      <p>The route you requested does not exist.</p>
      <Link to="/">Back to home</Link>
    </section>
  );
}
