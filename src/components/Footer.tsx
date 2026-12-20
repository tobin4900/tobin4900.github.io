import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-sm text-subtle sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>{site.whatsappDisplay} · {site.email}</p>
      </div>
    </footer>
  );
}
