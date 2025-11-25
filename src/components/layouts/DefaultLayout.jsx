import { Outlet } from "react-router";
import { useState } from "react";
import Header from "../elements/Header";
import Button from "../elements/Button";

export default function Layout() {
  const [btnTitle, setBtnTitle] = useState("Click Me");
  function Click() {
    console.log("clicked");
    setBtnTitle("Clicked");
  }

  return (
    <div className="2xl:container mx-auto">
      <header className="shadow-md p-4 bg-white flex justify-between items-center">
        <h1>My Website</h1>
        <nav className="flex items-center gap-4">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>© 2025 My Website</p>
        <Button onClick={Click} className="bg-amber-500">
          {btnTitle}
        </Button>
      </footer>
    </div>
  );
}
