import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <Link href="/" className="logo">
          Campus<span>Events</span>
        </Link>

        <nav>
          <Link href="/">Home</Link>
          <Link href="/events">Explore Events</Link>
          <Link href="/create-event" className="nav-button">
            + Create Event
          </Link>
        </nav>
      </div>
    </header>
  );
}