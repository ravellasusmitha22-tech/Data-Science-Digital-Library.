import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-mute">404</p>
      <h1 className="mt-3 max-w-[18ch] text-[32px] leading-tight">This shelf is empty.</h1>
      <p className="mt-2 max-w-[42ch] text-[13.5px] leading-relaxed text-ink-mute">
        The page you asked for is not in the catalogue. The index is a better place to start.
      </p>
      <Link to="/" className="btn btn-primary mt-6">
        <ArrowLeft size={14} /> Back to the library
      </Link>
    </div>
  );
}
