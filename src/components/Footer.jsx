export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <p>© {year} Gestor de Series y Películas</p>
    </footer>
  );
}
