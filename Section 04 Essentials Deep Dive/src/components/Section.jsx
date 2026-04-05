export default function Section({ title, children, ...props }) {
  return (
    <section {...props}>
      {/* Renders only if title is provided */}
      <h2>{title}</h2>
      {children}
    </section>
  );
}
