import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { siteSettings } from "@/lib/site-settings";

export default function Home() {
  return (
    <main className="retro-grid min-h-screen">
      <Navbar />
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div>
          <Badge>{siteSettings.hero.badge}</Badge>
          <h1 className="mt-6 font-heading text-5xl leading-tight md:text-7xl">{siteSettings.hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg font-semibold text-black/70">{siteSettings.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <Link href="/create">
                {siteSettings.hero.primaryCta}
                <ArrowRight size={18} />
              </Link>
            </Button>
            <Button size="lg" variant="white" asChild>
              <Link href="/author">{siteSettings.hero.secondaryCta}</Link>
            </Button>
          </div>
        </div>
        <Card className="rotate-1 bg-white">
          <CardContent className="p-8">
            <div className="rounded-2xl border-2 border-black bg-yellow-100 p-6 shadow-brutalSm">
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 place-items-center rounded-full border-2 border-black bg-secondary font-heading text-3xl">CV</div>
                <div>
                  <h3 className="font-heading text-3xl">Marcel Dev</h3>
                  <p className="font-bold">Frontend Developer</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                <div className="h-4 rounded bg-black/80" />
                <div className="h-4 w-4/5 rounded bg-black/60" />
                <div className="h-4 w-2/3 rounded bg-black/40" />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {["React", "Next", "UI"].map((x) => (
                  <span key={x} className="rounded-lg border-2 border-black bg-primary p-2 text-center font-black">
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <Card className="bg-primary">
          <CardHeader>
            <CardTitle>{siteSettings.about.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="max-w-3xl text-lg font-bold">{siteSettings.about.text}</p>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-heading text-4xl">Fitur Lengkap</h2>
          <Wand2 size={42} />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {siteSettings.features.map((feature, index) => (
            <Card key={feature} className={index % 2 ? "bg-secondary" : "bg-white"}>
              <CardContent className="flex gap-3 p-6">
                <CheckCircle2 className="mt-1 shrink-0" />
                <p className="font-black">{feature}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-8 font-heading text-4xl">Cara Pakai</h2>
        <div className="grid gap-5 md:grid-cols-4">
          {siteSettings.steps.map((step, index) => (
            <Card key={step} className="bg-yellow-100">
              <CardContent className="p-6">
                <span className="font-heading text-5xl">0{index + 1}</span>
                <p className="mt-4 font-black">{step}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <Card className="bg-secondary">
          <CardContent className="grid gap-6 p-8 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-heading text-4xl">Siap bikin CV?</h2>
              <p className="mt-2 font-bold">Tanpa login. Limit 10 CV per browser/IP lokal.</p>
            </div>
            <Button size="lg" asChild>
              <Link href="/create">
                <FileText /> Mulai Buat
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
      <Footer />
    </main>
  );
}
