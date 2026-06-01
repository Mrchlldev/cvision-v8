"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Eye, Trash2, X } from "lucide-react";
import { Navbar } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CVPreview, type CVData } from "@/components/cv/cv-builder";

type Item = CVData;

export default function HistoryPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [selected, setSelected] = useState<Item | null>(null);

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem("cvision-history") || "[]"));
  }, []);

  const clear = () => {
    localStorage.removeItem("cvision-history");
    localStorage.removeItem("cvision-count");
    setItems([]);
    setSelected(null);
  };

  return (
    <main className="retro-grid min-h-screen">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge>LocalStorage</Badge>
            <h1 className="mt-4 font-heading text-5xl">History CV</h1>
            <p className="mt-2 font-bold text-black/70">CV yang berhasil dibuat akan tampil di sini secara otomatis.</p>
          </div>
          <Button variant="destructive" onClick={clear}>
            <Trash2 size={18} /> Hapus History
          </Button>
        </div>

        {items.length === 0 ? (
          <Card className="bg-white">
            <CardContent className="p-8">
              <h2 className="font-heading text-3xl">Belum ada CV.</h2>
              <p className="mt-2 font-bold">Buat CV pertama kamu sekarang.</p>
              <Button asChild className="mt-5"><Link href="/create">Buat CV</Link></Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Card key={item.id} className="bg-white">
                <CardHeader><CardTitle>{item.name}</CardTitle></CardHeader>
                <CardContent>
                  <p className="font-black">{item.title}</p>
                  <p className="mt-2 text-sm font-bold text-black/60">Theme: {item.theme}</p>
                  <p className="mt-1 text-sm font-bold text-black/60">{new Date(item.createdAt).toLocaleString("id-ID")}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Button type="button" onClick={() => setSelected(item)}><Eye size={17} /> Lihat CV</Button>
                    <Button asChild variant="secondary"><Link href="/create">Buat Lagi</Link></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {selected ? (
        <div className="history-modal-backdrop">
          <div className="history-modal-card">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <Badge>Preview CV</Badge>
                <h2 className="mt-2 text-2xl font-black">{selected.name}</h2>
              </div>
              <Button type="button" variant="destructive" size="sm" onClick={() => setSelected(null)}><X size={18} /></Button>
            </div>
            <div className="history-preview-wrap">
              <CVPreview cv={selected} readonly />
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
