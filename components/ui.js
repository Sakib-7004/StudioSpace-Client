"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { authClient } from "@/lib/api";

export const Spinner = () => (
  <div className="flex justify-center py-20"><span className="loading loading-ring loading-lg text-primary" /></div>
);

export const Empty = ({ text, href, label }) => (
  <div className="text-center py-16 space-y-4">
    <p className="text-5xl">🎞️</p><p>{text}</p>
    <Link href={href} className="btn btn-primary">{label}</Link>
  </div>
);

export const Modal = ({ title, onClose, children }) => (
  <div className="modal modal-open">
    <div className="modal-box">
      <h3 className="font-bold text-lg mb-4">{title}</h3>
      {children}
      <button className="btn btn-ghost w-full mt-2" onClick={onClose}>Close</button>
    </div>
  </div>
);

export function Private({ children }) {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
    // wait until the session is loaded, so reload does not send you to login
    if (!isPending && !data) router.replace(`/login?next=${path}`);
  }, [isPending, data, path, router]);
  if (isPending || !data) return <Spinner />;
  return children(data.user);
}

export const StudioCard = ({ s }) => (
  <div className="card bg-base-100 border border-base-300 h-full">
    <img src={s.image} alt={s.title} className="h-48 w-full object-cover rounded-t-box" />
    <div className="card-body">
      <span className="badge badge-primary">{s.category}</span>
      <h3 className="card-title line-clamp-1">{s.title}</h3>
      <p>{s.location}</p>
      <div className="flex justify-between"><b>${s.rate} / hr</b><span className="badge badge-warning">★ {s.rating || "New"}</span></div>
      <Link href={`/studios/${s._id}`} className="btn btn-primary">View Details</Link>
    </div>
  </div>
);
