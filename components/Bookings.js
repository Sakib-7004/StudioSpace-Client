"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { Spinner, Empty, Modal } from "@/components/ui";

const colors = { Pending: "badge-warning", Confirmed: "badge-success", Completed: "badge-info", Cancelled: "badge-error" };

export default function Bookings({ host }) {
  const [list, setList] = useState(null);
  const [cancelId, setCancelId] = useState(null);
  const load = () => api(host ? "/host-bookings" : "/my-bookings").then(setList).catch((e) => { toast.error(e.message); setList([]); });
  useEffect(() => { load(); }, []);

  async function change(id, status) {
    try {
      await api(`/bookings/${id}`, "PATCH", { status });
      toast.success(`Booking ${status.toLowerCase()}`);
      load();
    } catch (err) { toast.error(err.message); }
    setCancelId(null);
  }

  if (!list) return <Spinner />;
  if (!list.length) return <Empty text="No bookings yet." href="/studios" label="Explore studios" />;
  return (
    <div className="space-y-3">
      {list.map((b) => (
        <div key={b._id} className="p-4 border border-base-300 rounded-box flex flex-wrap gap-3 items-center">
          <div className="grow"><b>{b.title}</b><p>{b.date}, {b.start}:00 to {b.end}:00, total ${b.total}{host && ` (${b.userEmail})`}</p></div>
          <span className={`badge ${colors[b.status]}`}>{b.status}</span>
          {host && b.status === "Pending" && <button className="btn btn-sm btn-primary" onClick={() => change(b._id, "Confirmed")}>Confirm</button>}
          {host && b.status === "Confirmed" && <button className="btn btn-sm" onClick={() => change(b._id, "Completed")}>Mark completed</button>}
          {b.status === "Pending" && <button className="btn btn-sm btn-error" onClick={() => setCancelId(b._id)}>Cancel Booking</button>}
        </div>
      ))}
      {cancelId && (
        <Modal title="Cancel this booking?" onClose={() => setCancelId(null)}>
          <button className="btn btn-error w-full" onClick={() => change(cancelId, "Cancelled")}>Yes, cancel it</button>
        </Modal>
      )}
    </div>
  );
}
