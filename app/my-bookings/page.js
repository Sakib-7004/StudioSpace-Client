"use client";
import { Private } from "@/components/ui";
import Bookings from "@/components/Bookings";

export default function Page() {
  return <Private>{() => <><h2>My bookings</h2><Bookings /></>}</Private>;
}
