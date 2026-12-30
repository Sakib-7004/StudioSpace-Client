"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { Private, Spinner } from "@/components/ui";
import StudioForm from "@/components/StudioForm";

function Edit({ user }) {
  const { id } = useParams();
  const [studio, setStudio] = useState(null);
  useEffect(() => { api(`/studios/${id}`).then(setStudio).catch((e) => toast.error(e.message)); }, [id]);
  if (!studio) return <Spinner />;
  if (studio.ownerEmail !== user.email) return <p>You can only edit your own studio.</p>;
  return <StudioForm user={user} studio={studio} />;
}

export default function Page() {
  return <Private>{(user) => <Edit user={user} />}</Private>;
}
