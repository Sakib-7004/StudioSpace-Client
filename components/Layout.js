"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { authClient, categories } from "@/lib/api";

const Logo = () => <Link href="/" className="text-2xl font-bold font-serif">◎ StudioSpace</Link>;
const links = [["/", "Home"], ["/studios", "Explore Studios"], ["/#how", "How It Works"], ["/#about", "About Us"]];
const menu = [["/my-bookings#top", "Dashboard"], ["/add-studio", "Add New Studio"], ["/my-listings", "My Studio Listings"], ["/my-bookings", "My Bookings"]];

export default function Layout({ children }) {
  const { data } = authClient.useSession();
  const path = usePathname();
  const [dark, setDark] = useState(false);

  useEffect(() => { try { setDark(localStorage.getItem("theme") === "dark"); } catch {} }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);

  function toggleTheme() {
    setDark(!dark);
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch {}
  }
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    await authClient.signOut();
    toast.success("Logged out");
  }
  const navLinks = links.map(([href, name]) => (
    <Link key={href} href={href} className={`btn btn-sm ${path === href ? "btn-primary" : "btn-ghost"}`}>{name}</Link>
  ));

  return (
    <>
      <header className="navbar sticky top-0 z-20 bg-base-100 border-b border-base-300 flex-wrap gap-2 px-4">
        <div className="flex-1"><Logo /></div>
        <nav className="order-last w-full lg:order-none lg:w-auto flex flex-wrap gap-1">{navLinks}</nav>
        <button className="btn btn-sm btn-ghost" onClick={toggleTheme} aria-label="Change theme">{dark ? "☀️" : "🌙"}</button>
        {data ? (
          <div className="dropdown dropdown-end dropdown-hover">
            <div tabIndex={0} role="button" className="avatar avatar-placeholder">
              <div className="w-10 rounded-full bg-primary text-primary-content">
                {data.user.image ? <img src={data.user.image} alt="profile" /> : <span>{data.user.name[0]}</span>}
              </div>
            </div>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow w-52">
              <li className="menu-title">{data.user.name}</li>
              {menu.map(([href, name]) => <li key={name}><Link href={href}>{name}</Link></li>)}
              <li><button onClick={logout}>Logout</button></li>
            </ul>
          </div>
        ) : (
          <div className="flex gap-2"><Link href="/login" className="btn btn-sm">Login</Link><Link href="/register" className="btn btn-sm btn-primary">Register</Link></div>
        )}
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8 min-h-screen">{children}</main>
      <footer className="footer sm:footer-horizontal bg-base-200 p-10">
        <aside><Logo /><p>Creative spaces, booked by the hour.</p><p>© 2026 StudioSpace. Terms apply.</p></aside>
        <nav><h6 className="footer-title">Links</h6>{links.map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}</nav>
        <nav><h6 className="footer-title">Categories</h6>{categories.map((c) => <Link key={c} href={`/studios?category=${c}`}>{c}</Link>)}</nav>
        <form onSubmit={(e) => { e.preventDefault(); e.target.reset(); toast.success("Subscribed!"); }}>
          <h6 className="footer-title">Newsletter</h6>
          <input type="email" required placeholder="Your email" className="input" />
          <button className="btn btn-primary">Subscribe</button>
          <div className="flex gap-4 text-lg"><a href="https://x.com" aria-label="X">𝕏</a><a href="https://facebook.com">Facebook</a><a href="https://instagram.com">Instagram</a></div>
        </form>
      </footer>
      <Toaster />
    </>
  );
}
