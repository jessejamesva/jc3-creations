import { useState } from "react";
import BookCard from "./components/BookCard";
import Modal from "./components/Modal";
import "./style.css";

export default function App() {
  const [selected, setSelected] = useState(null);

  const books = [
    {
      title: "Strategy",
      desc: "From market insight to scalable frameworks — we build your strategy like architecture.",
    },
    {
      title: "Operations",
      desc: "Efficiency is an art form. Let’s refine your workflow.",
    },
    {
      title: "Development",
      desc: "From concept to code — translating human ideas into systems.",
    },
    {
      title: "Creative",
      desc: "Every business has a myth. We help you tell yours.",
    },
    {
      title: "Consultations",
      desc: "Let’s start the conversation — schedule your session.",
    },
  ];

  return (
    <div className="app">
      <header>
        <h1>JC3 Creations</h1>
        <p className="tagline">Where Ideas Are Built, Not Sold.</p>
      </header>

      <main>
        <div className="bookshelf">
          {books.map((book, i) => (
            <BookCard
              key={i}
              title={book.title}
              onClick={() => setSelected(book)}
            />
          ))}
        </div>

        <button className="cta" onClick={() => setSelected(books[4])}>
          Book a Consultation
        </button>
      </main>

      <footer>
        <p>© 2025 JC3 Creations · Consulting with Purpose</p>
      </footer>

      {selected && (
        <Modal
          title={selected.title}
          desc={selected.desc}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
