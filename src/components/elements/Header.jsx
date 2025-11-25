export default function Header({ title, children, ...props }) {
  return (
    <header className="shadow-md p-4 bg-white flex justify-between items-center">
      <h1>{title}</h1>
      <nav className="flex items-center gap-4">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>
      <p>
        <li>
          <a href=""></a>
        </li>
      </p>
    </header>
  );
}
