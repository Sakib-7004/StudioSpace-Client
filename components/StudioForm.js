"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api, categories } from "@/lib/api";

const amenities = ["Wi-Fi", "Air conditioning", "Parking", "Lighting kit", "Microphones", "Backdrops"];

export default function StudioForm({ user, studio = {} }) {
  const router = useRouter();
  const [image, setImage] = useState(studio.image || "");

  async function upload(e) {
    const body = new FormData();
    body.append("image", e.target.files[0]);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body });
    const data = await res.json();
    if (!data.success) return toast.error("Image upload failed");
    setImage(data.data.url);
    toast.success("Image uploaded");
  }

  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const data = {
      ...Object.fromEntries(form),
      image,
      amenities: form.getAll("amenities"),
      gallery: form.get("gallery").split(",").map((x) => x.trim()).filter(Boolean),
    };
    try {
      await api(studio._id ? `/studios/${studio._id}` : "/studios", studio._id ? "PATCH" : "POST", data);
      toast.success(studio._id ? "Studio updated" : "Studio added");
      router.push("/my-listings");
    } catch (err) { toast.error(err.message); }
  }

  const field = (name, label, type = "text") => (
    <label className="block">{label}<input name={name} type={type} min="0" required defaultValue={studio[name]} className="input w-full" /></label>
  );

  return (
    <form onSubmit={submit} className="max-w-xl mx-auto space-y-3">
      <h2>{studio._id ? "Update studio" : "Add new studio"}</h2>
      {field("title", "Title")}
      <label className="block">Category
        <select name="category" defaultValue={studio.category} className="select w-full">{categories.map((c) => <option key={c}>{c}</option>)}</select>
      </label>
      {field("rate", "Hourly rate ($)", "number")}
      {field("deposit", "Security deposit ($)", "number")}
      {field("capacity", "Max capacity", "number")}
      {field("location", "Location / address")}
      <label className="block">Upload image<input type="file" accept="image/*" onChange={upload} className="file-input w-full" /></label>
      <label className="block">Image URL<input type="url" required value={image} onChange={(e) => setImage(e.target.value)} className="input w-full" /></label>
      <label className="block">More gallery image URLs (comma separated)<input name="gallery" defaultValue={studio.gallery?.join(", ")} className="input w-full" /></label>
      <div className="flex flex-wrap gap-3">
        {amenities.map((a) => <label key={a} className="flex gap-1"><input type="checkbox" name="amenities" value={a} defaultChecked={studio.amenities?.includes(a)} className="checkbox checkbox-sm" />{a}</label>)}
      </div>
      <label className="block">Detailed overview<textarea name="overview" required defaultValue={studio.overview} className="textarea w-full" /></label>
      <input readOnly value={user.name} aria-label="Your name" className="input w-full" />
      <input readOnly value={user.email} aria-label="Your email" className="input w-full" />
      <button className="btn btn-primary w-full">{studio._id ? "Save changes" : "Add studio"}</button>
    </form>
  );
}
