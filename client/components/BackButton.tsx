import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function BackButton({ fallback = "/dashboard" }: { fallback?: string }) {
  const nav = useNavigate();
  return (
    <button
      onClick={() => {
        if (window.history.length > 1) nav(-1);
        else nav(fallback);
      }}
      className="h-9 px-2 inline-flex items-center gap-1 rounded-md border border-border hover:bg-muted/60"
      aria-label="Go back"
    >
      <ArrowLeft className="h-4 w-4" />
      <span className="hidden sm:inline text-sm">Back</span>
    </button>
  );
}
