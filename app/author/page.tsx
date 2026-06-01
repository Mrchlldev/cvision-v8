import Link from "next/link";
import { ExternalLink, Github, Sparkles } from "lucide-react";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AuthorPage() {
  return (
    <main className="retro-grid min-h-screen">
      <Navbar />
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-[1fr_420px]">
        <div>
          <Badge>Author</Badge>
          <h1 className="mt-5 font-heading text-5xl leading-tight md:text-7xl">Marcel Abimanyu</h1>
          <p className="mt-5 max-w-2xl text-lg font-bold text-black/70">
            Developer di balik CVIsion. Project ini dibuat sebagai website CV builder gratis dengan gaya RetroUI / NeoBrutalism, Next.js, TypeScript, Tailwind CSS, dan komponen UI reusable.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <Link href="https://www.mrchllanuu.eu.org" target="_blank" rel="noreferrer">
                Portfolio <ExternalLink size={18} />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/create">Buat CV</Link>
            </Button>
          </div>
        </div>

        <Card className="bg-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles /> Creator Card
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-3xl border-2 border-black bg-white p-6 shadow-brutalSm">
              <div className="grid h-28 w-28 place-items-center rounded-full border-2 border-black bg-secondary font-heading text-4xl shadow-brutalSm">
                MA
              </div>
              <h2 className="mt-6 font-heading text-4xl">Mrchlldev</h2>
              <p className="mt-2 font-black">Frontend • Backend • UI Builder</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Next.js", "TypeScript", "Tailwind", "Shadcn UI"].map((item) => (
                  <span key={item} className="rounded-xl border-2 border-black bg-yellow-100 px-3 py-1 font-black">
                    {item}
                  </span>
                ))}
              </div>
              <Button className="mt-6 w-full" variant="white" asChild>
                <Link href="https://www.mrchllanuu.eu.org" target="_blank" rel="noreferrer">
                  <Github size={18} /> Visit Portfolio
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
      <Footer />
    </main>
  );
}
