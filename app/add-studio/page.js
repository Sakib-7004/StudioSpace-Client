"use client";
import { Private } from "@/components/ui";
import StudioForm from "@/components/StudioForm";

export default function Page() {
  return <Private>{(user) => <StudioForm user={user} />}</Private>;
}
