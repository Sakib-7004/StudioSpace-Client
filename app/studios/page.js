"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api, categories } from "@/lib/api";
import { StudioCard, Spinner, Empty } from "@/components/ui";

function Explore() {
  const params = useSearchParams();
  const [category, setCategory] = useState(params.get("category") || "");
  const [search, setSearch] = useState("");
  const [studios, setStudios] = useState(null);

  useEffect(() => { setCategory(params.get("category") || ""); }, [params]);
  useEffect(() => {
    api(`/studios?${new URLSearchParams({ search, category })}`).then(setStudios).catch(() => setStudios([]));
  }, [search, category]);

  return (
    <>
      <h2>Explore studios</h2>
      <div className="flex flex-wrap gap-3 mb-6">
        <input className="input" placeholder="Search title or location" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {!studios ? <Spinner /> : studios.length === 0 ? <Empty text="No studios match your search." href="/add-studio" label="Host your space" /> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{studios.map((s) => <StudioCard key={s._id} s={s} />)}</div>
      )}
    </>
  );
}

export default function Page() {
  return <Suspense fallback={<Spinner />}><Explore /></Suspense>;
}
