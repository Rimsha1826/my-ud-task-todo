export default function Header({ title }) {
  return (
    <header style={{ background: "#2563eb", padding: "10px", color: "white" }}>
      <h1>{title}</h1>
    </header>
  );
}
