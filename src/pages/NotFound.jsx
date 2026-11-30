import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="section container center">
      <h1 className="page-title">404 - <span className="accent">Page not found</span></h1>
      <p className="empty">The page you are looking for does not exist.</p>
      <Button to="/">Back to Home</Button>
    </section>
  );
}