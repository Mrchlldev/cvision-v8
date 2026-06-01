import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteSettings } from "@/lib/site-settings";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-black bg-background/90 backdrop-blur no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="font-heading text-2xl md:text-3xl">
          CVIsion
        </Link>
        <nav className="hidden gap-2 lg:flex">
          {siteSettings.nav.map((n) => (
            <Button key={n.href} asChild variant="ghost">
              <Link href={n.href}>{n.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="flex gap-2">
          <Button asChild variant="white" className="hidden sm:inline-flex">
            <Link href="/author">Author</Link>
          </Button>
          <Button asChild>
            <Link href="/create">Buat CV</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
