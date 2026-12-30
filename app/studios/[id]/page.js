"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { api, authClient } from "@/lib/api";
import { Spinner, Modal } from "@/components/ui";

export default function Details() {
  const { id } = useParams();
  const router = useRouter();
  const { data } = authClient.useSession();
  const [s, setStudio] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const load = () => api(`/studios/${id}`).then(setStudio).catch((e) => setError(e.message));
  useEffect(() => { load(); }, [id]);
  if (error) return <p>{error}</p>;
  if (!s) return <Spinner />;

  async function send(e, path, message) {
    e.preventDefault();
    const form = e.target;
    try {
      await api(path, "POST", { ...Object.fromEntries(new FormData(form)), studioId: id });
      toast.success(message);
      form.reset(); setOpen(false); load();
    } catch (err) { toast.error(err.message); }
  }

  return (
    <div className="space-y-6">
      <Swiper modules={[Navigation]} navigation>
        {[s.image, ...(s.gallery || [])].map((src, i) => <SwiperSlide key={i}><img src={src} alt={s.title} className="w-full h-96 object-cover rounded-box" /></SwiperSlide>)}
      </Swiper>
      <span className="badge badge-primary">{s.category}</span>
      <h1 className="text-4xl">{s.title}</h1>
      <p>{s.location} | ★ {s.rating || "New"}</p>
      <p>{s.overview}</p>
      <p><b>${s.rate} / hr</b>, deposit ${s.deposit}, up to {s.capacity} people</p>
      <div className="flex flex-wrap gap-2">{s.amenities.map((a) => <span key={a} className="badge badge-outline">{a}</span>)}</div>
      <p>Hosted by {s.ownerName} ({s.ownerEmail})</p>
      <button className="btn btn-primary" onClick={() => (data ? setOpen(true) : router.push(`/login?next=/studios/${id}`))}>Book Workspace Now</button>

      <h2>Reviews</h2>
      {s.reviews.length === 0 && <p>No reviews yet.</p>}
      {s.reviews.map((r, i) => <div key={i} className="p-4 bg-base-200 rounded-box"><b>{r.name}</b> ★ {r.stars}<p>{r.text}</p></div>)}
      {data && (
        <form onSubmit={(e) => send(e, `/studios/${id}/reviews`, "Review added")} className="flex flex-wrap gap-2">
          <select name="stars" className="select w-24">{[5, 4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}</select>
          <input name="text" required placeholder="Write a review" className="input grow" />
          <button className="btn btn-primary">Post review</button>
        </form>
      )}
      {open && (
        <Modal title={`Book ${s.title}`} onClose={() => setOpen(false)}>
          <form onSubmit={(e) => send(e, "/bookings", "Booking request sent")} className="space-y-3">
            <label className="block">Date<input name="date" type="date" required className="input w-full" /></label>
            <label className="block">Start hour (0-23)<input name="start" type="number" min="0" max="23" required className="input w-full" /></label>
            <label className="block">End hour (1-24)<input name="end" type="number" min="1" max="24" required className="input w-full" /></label>
            <button className="btn btn-primary w-full">Confirm request</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
