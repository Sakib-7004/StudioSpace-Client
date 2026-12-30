import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-20 space-y-4">
      <p className="text-8xl">🎬🔦</p>
      <h1 className="text-4xl">404: This scene was cut</h1>
      <Link href="/" className="btn btn-primary">Return to Home</Link>
    </div>
  );
}
