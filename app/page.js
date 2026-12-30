"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { api, categories } from "@/lib/api";
import { StudioCard, Spinner } from "@/components/ui";

const slides = [["Find your next shoot space", "Photo lofts and sound stages by the hour."], ["Record without the noise", "Quiet podcast rooms and music suites."], ["Your empty studio can earn", "List it and meet local creators."]];
const steps = ["Discover Spaces", "Select Shoot Hours", "Book Instantly", "Create & Produce"];
const promises = ["Liability protection", "Verified profiles", "Equipment safety", "24/7 host support"];

export default function Home() {
  const [studios, setStudios] = useState(null);
  useEffect(() => { api("/studios?limit=6").then(setStudios).catch(() => setStudios([])); }, []);

  return (
    <div className="space-y-16">
      <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 4000 }} pagination={{ clickable: true }} loop className="rounded-box">
        {slides.map(([title, text], i) => (
          <SwiperSlide key={title}>
            <div className="hero min-h-96 bg-cover" style={{ backgroundImage: `url(https://picsum.photos/seed/hero${i}/1600/700)` }}>
              <div className="hero-overlay" />
              <div className="hero-content text-center text-white flex-col py-12">
                <h1 className="text-4xl md:text-5xl">{title}</h1><p>{text}</p>
                <div className="flex gap-3">
                  <Link href="/studios" className="btn btn-primary">Explore Studios</Link>
                  <Link href="/studios" className="btn">Host Your Space</Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <section>
        <h2>Featured studios</h2>
        {!studios ? <Spinner /> : studios.length === 0 ? <p>No studios yet.</p> : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{studios.map((s) => <StudioCard key={s._id} s={s} />)}</div>
        )}
      </section>
      <section>
        <h2>Browse by category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((c) => <Link key={c} href={`/studios?category=${c}`} className="btn btn-outline btn-primary h-24">{c}</Link>)}
        </div>
      </section>
      <section id="how">
        <h2>How booking works</h2>
        <ul className="steps steps-vertical md:steps-horizontal w-full">{steps.map((s) => <li key={s} className="step step-primary">{s}</li>)}</ul>
      </section>
      <section id="about">
        <h2>Host guarantee and creator support</h2>
        <p className="mb-4">StudioSpace connects creators with people who have rooms to share.</p>
        <div className="grid sm:grid-cols-4 gap-4">{promises.map((p) => <div key={p} className="p-6 bg-base-200 rounded-box">✔ {p}</div>)}</div>
      </section>
    </div>
  );
}
