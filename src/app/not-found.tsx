import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-6xl font-semibold text-white">404</h1>
      <p>No encontré esta página.</p>
      <Link href="/" className="underlined text-white">
        Volver al inicio
      </Link>
    </div>
  );
}
