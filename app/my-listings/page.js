"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { Private, Spinner, Empty, Modal } from "@/components/ui";
import Bookings from "@/components/Bookings";

function Listings() {
  const [list, setList] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const load = () => api("/my-studios").then(setList).catch((e) => { toast.error(e.message); setList([]); });
  useEffect(() => { load(); }, []);

  async function remove() {
    try {
      await api(`/studios/${deleteId}`, "DELETE");
      toast.success("Studio deleted");
      load();
    } catch (err) { toast.error(err.message); }
    setDeleteId(null);
  }

  if (!list) return <Spinner />;
  return (
    <div className="space-y-6">
      <h2>My studio listings</h2>
      {!list.length && <Empty text="You have not listed a studio." href="/add-studio" label="Add new studio" />}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((s) => (
          <div key={s._id} className="card border border-base-300">
            <img src={s.image} alt={s.title} className="h-48 object-cover rounded-t-box" />
            <div className="card-body">
              <h3 className="card-title">{s.title}</h3><p>${s.rate} / hr</p>
              <Link href={`/studios/edit/${s._id}`} className="btn btn-primary">Update</Link>
              <button className="btn btn-error" onClick={() => setDeleteId(s._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <h2>Booking requests</h2>
      <Bookings host />
      {deleteId && (
        <Modal title="Delete this studio?" onClose={() => setDeleteId(null)}>
          <button className="btn btn-error w-full" onClick={remove}>Yes, delete it</button>
        </Modal>
      )}
    </div>
  );
}

export default function Page() {
  return <Private>{() => <Listings />}</Private>;
}
