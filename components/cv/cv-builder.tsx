"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Check, Download, FileImage, FileText, Plus, RotateCcw, Save, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { backgroundStyles, bodyFonts, cvThemes, titleFonts } from "@/lib/site-settings";

export type ExtraSection = {
  id: string;
  title: string;
  content: string;
  titleSize?: number;
  bodySize?: number;
};

type FontSizes = {
  name: number;
  jobTitle: number;
  contact: number;
  profileTitle: number;
  profileBody: number;
  skillsTitle: number;
  skillsBody: number;
  educationTitle: number;
  educationBody: number;
  experienceTitle: number;
  experienceBody: number;
};

export type CVData = {
  id: string;
  name: string;
  title: string;
  profile: string;
  contact: string;
  skills: string;
  education: string;
  experience: string;
  sections: ExtraSection[];
  theme: string;
  titleFont: string;
  bodyFont: string;
  bgStyle: string;
  bgColor: string;
  photoStyle: string;
  photo?: string;
  titleBgEnabled: boolean;
  titleBgStyle: string;
  fontSizes: FontSizes;
  createdAt: string;
};

const defaultFontSizes: FontSizes = {
  name: 44,
  jobTitle: 18,
  contact: 13,
  profileTitle: 18,
  profileBody: 12,
  skillsTitle: 18,
  skillsBody: 12,
  educationTitle: 18,
  educationBody: 12,
  experienceTitle: 18,
  experienceBody: 12,
};

const blank: CVData = {
  id: "",
  name: "Nama Kamu",
  title: "Posisi / Profesi",
  profile: "Tulis ringkasan profil kamu di sini.",
  contact: "email@example.com • 08xxxx • Kota",
  skills: "Next.js, TypeScript, UI Design",
  education: "Nama Sekolah / Kampus - Jurusan",
  experience: "Pengalaman kerja, project, organisasi, atau freelance.",
  sections: [{ id: "section-1", title: "Section Baru", content: "Isi section tambahan.", titleSize: 18, bodySize: 12 }],
  theme: "Modern",
  titleFont: "Syne",
  bodyFont: "Space Grotesk",
  bgStyle: "Grid",
  bgColor: "#fff7c2",
  photoStyle: "Rounded",
  titleBgEnabled: false,
  titleBgStyle: "Rounded",
  fontSizes: defaultFontSizes,
  createdAt: "",
};

function getHistory(): CVData[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("cvision-history") || "[]");
  } catch {
    return [];
  }
}

function normalizeCV(data: Partial<CVData> & { id?: string }): CVData {
  return {
    ...blank,
    ...data,
    fontSizes: { ...defaultFontSizes, ...(data.fontSizes || {}) },
    sections:
      data.sections && Array.isArray(data.sections)
        ? data.sections.map((section) => ({ titleSize: 18, bodySize: 12, ...section }))
        : [{ id: crypto.randomUUID(), title: "Section Baru", content: "Isi section tambahan.", titleSize: 18, bodySize: 12 }],
    id: data.id || "",
  } as CVData;
}

function saveHistory(data: CVData) {
  const items = getHistory();
  const next = [data, ...items.filter((x) => x.id !== data.id)].slice(0, 10);
  localStorage.setItem("cvision-history", JSON.stringify(next));
  localStorage.setItem("cvision-count", String(next.length));
}

function bgClass(style: string) {
  if (style === "Dots") return "bg-[radial-gradient(#111_1px,transparent_1px)] [background-size:18px_18px]";
  if (style === "Diagonal") return "bg-[repeating-linear-gradient(135deg,rgba(0,0,0,.08)_0_8px,transparent_8px_16px)]";
  if (style === "Paper") return "bg-[linear-gradient(rgba(255,255,255,.65),rgba(255,255,255,.65))]";
  if (style === "Gradient") return "bg-gradient-to-br from-white via-yellow-100 to-blue-200";
  if (style === "Soft Wave") return "bg-[radial-gradient(circle_at_15%_20%,rgba(163,255,18,.45),transparent_22%),radial-gradient(circle_at_85%_10%,rgba(125,200,255,.45),transparent_26%)]";
  if (style === "Corner Blob") return "bg-[radial-gradient(circle_at_0%_0%,rgba(255,111,111,.42),transparent_30%),radial-gradient(circle_at_100%_100%,rgba(163,255,18,.42),transparent_35%)]";
  if (style === "Checker") return "bg-[linear-gradient(45deg,rgba(0,0,0,.08)_25%,transparent_25%),linear-gradient(-45deg,rgba(0,0,0,.08)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,rgba(0,0,0,.08)_75%),linear-gradient(-45deg,transparent_75%,rgba(0,0,0,.08)_75%)] [background-size:26px_26px] [background-position:0_0,0_13px,13px_-13px,-13px_0px]";
  if (style === "Notebook") return "bg-[linear-gradient(rgba(255,111,111,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(125,200,255,.22)_1px,transparent_1px)] [background-size:100%_32px,32px_100%]";
  if (style === "Blueprint") return "bg-blue-200 bg-[linear-gradient(rgba(255,255,255,.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:28px_28px]";
  if (style === "Sunset") return "bg-[linear-gradient(135deg,#fff7c2_0%,#ffb4de_48%,#7dc8ff_100%)]";
  if (style === "Mint Blob") return "bg-[radial-gradient(circle_at_20%_20%,rgba(163,255,18,.7),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(125,200,255,.58),transparent_34%)]";
  if (style === "Noise") return "bg-[radial-gradient(rgba(0,0,0,.16)_1px,transparent_1px)] [background-size:12px_12px]";
  if (style === "Stripes") return "bg-[repeating-linear-gradient(90deg,rgba(0,0,0,.08)_0_10px,transparent_10px_24px)]";
  if (style === "Halftone") return "bg-[radial-gradient(circle,rgba(0,0,0,.22)_1.5px,transparent_2px)] [background-size:20px_20px]";
  if (style === "Tiny Dots") return "bg-[radial-gradient(rgba(0,0,0,.42)_1px,transparent_1.5px)] [background-size:14px_14px]";
  if (style === "Clean Line") return "bg-[linear-gradient(rgba(0,0,0,.18)_2px,transparent_2px)] [background-size:100%_120px]";
  if (style === "Warm Paper") return "bg-[radial-gradient(circle_at_10%_10%,rgba(255,255,255,.75),transparent_28%),linear-gradient(135deg,#fff8df,#f7e7b0)]";
  if (style === "Cool Paper") return "bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,.8),transparent_25%),linear-gradient(135deg,#eef8ff,#dbeafe)]";
  if (style === "Rose Grid") return "bg-pink-100 bg-[linear-gradient(rgba(0,0,0,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.06)_1px,transparent_1px)] [background-size:30px_30px]";
  if (style === "Lime Grid") return "bg-lime-100 bg-[linear-gradient(rgba(0,0,0,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.08)_1px,transparent_1px)] [background-size:30px_30px]";
  if (style === "Blue Dots") return "bg-blue-100 bg-[radial-gradient(rgba(0,0,0,.28)_1.5px,transparent_2px)] [background-size:18px_18px]";
  if (style === "Elegant Plain") return "bg-[linear-gradient(180deg,rgba(255,255,255,.96),rgba(245,245,245,.96))]";
  if (style === "Soft Gradient") return "bg-[linear-gradient(135deg,#ffffff_0%,#fff7c2_45%,#ffe1f4_100%)]";
  if (style === "Cream Lines") return "bg-[#fff7df] bg-[repeating-linear-gradient(0deg,transparent_0_34px,rgba(0,0,0,.12)_35px_36px)]";
  if (style === "Gray Minimal") return "bg-[#f5f5f5] bg-[linear-gradient(90deg,rgba(0,0,0,.08)_1px,transparent_1px)] [background-size:80px_100%]";
  if (style === "Elegant Resume") return "bg-[#f7f7f7]";
  if (style === "Ivory Resume") return "bg-[#fbf7ee]";
  if (style === "White Resume") return "bg-white";
  if (style === "Peach Grid") return "bg-[#ffe5cf] bg-[linear-gradient(rgba(0,0,0,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.07)_1px,transparent_1px)] [background-size:26px_26px]";
  if (style === "Lavender Dots") return "bg-[#f0e8ff] bg-[radial-gradient(rgba(0,0,0,.24)_1.5px,transparent_2px)] [background-size:18px_18px]";
  if (style === "Soft Cream") return "bg-[linear-gradient(135deg,#fffdf5,#fff0bf)]";
  if (style === "Clean White") return "bg-white";
  if (style === "Professional Gray") return "bg-[#f3f4f6]";
  if (style === "Sage Paper") return "bg-[#eef7df] bg-[radial-gradient(rgba(0,0,0,.1)_1px,transparent_1.5px)] [background-size:20px_20px]";
  if (style === "Sky Paper") return "bg-[#edf8ff] bg-[linear-gradient(rgba(0,0,0,.06)_1px,transparent_1px)] [background-size:100%_34px]";
  if (style === "Grid") return "retro-grid";
  return "";
}

function safeFileName(name: string) {
  return (name || "cvision").replace(/[^a-z0-9-_]+/gi, "-").replace(/-+/g, "-").toLowerCase();
}

export function CVBuilder() {
  const [cv, setCv] = useState<CVData>(blank);
  const [msg, setMsg] = useState("");
  const [historyCount, setHistoryCount] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const [crop, setCrop] = useState<{ src: string; zoom: number; x: number; y: number } | null>(null);

  useEffect(() => {
    setHistoryCount(getHistory().length);
  }, [msg]);

  const remaining = Math.max(0, 10 - historyCount);
  const update = <K extends keyof CVData>(key: K, value: CVData[K]) => setCv((prev) => ({ ...prev, [key]: value }));
  const updateHtml = (key: keyof CVData, value: string) => setCv((prev) => ({ ...prev, [key]: value }));
  const updateFontSize = (key: keyof FontSizes, value: number) => {
    setCv((prev) => ({ ...prev, fontSizes: { ...prev.fontSizes, [key]: value } }));
  };

  const upload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCrop({ src: String(reader.result), zoom: 1, x: 0, y: 0 });
    reader.readAsDataURL(file);
  };

  const applyCrop = async () => {
    if (!crop) return;
    const image = new Image();
    image.src = crop.src;
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
    });
    const sourceSize = Math.min(image.naturalWidth, image.naturalHeight) / crop.zoom;
    const maxX = Math.max(0, image.naturalWidth - sourceSize);
    const maxY = Math.max(0, image.naturalHeight - sourceSize);
    const centerX = (image.naturalWidth - sourceSize) / 2;
    const centerY = (image.naturalHeight - sourceSize) / 2;
    const sx = Math.min(maxX, Math.max(0, centerX - crop.x * (image.naturalWidth / 280)));
    const sy = Math.min(maxY, Math.max(0, centerY - crop.y * (image.naturalHeight / 280)));
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 900;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(image, sx, sy, sourceSize, sourceSize, 0, 0, 900, 900);
    update("photo", canvas.toDataURL("image/jpeg", 0.92));
    setCrop(null);
  };

  const format = (cmd: string) => document.execCommand(cmd, false);
  const addSection = () => {
    setCv((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        { id: crypto.randomUUID(), title: `Section Baru ${prev.sections.length + 1}`, content: "Tulis isi section di sini.", titleSize: 18, bodySize: 12 },
      ],
    }));
  };

  const updateSection = (id: string, key: keyof ExtraSection, value: string | number) => {
    setCv((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => (section.id === id ? { ...section, [key]: value } : section)),
    }));
  };

  const deleteSection = (id: string) => setCv((prev) => ({ ...prev, sections: prev.sections.filter((section) => section.id !== id) }));

  const save = () => {
    const items = getHistory();
    if (!cv.id && items.length >= 10) {
      setMsg("Limit 10 CV sudah habis di browser ini.");
      return false;
    }
    const data = normalizeCV({ ...cv, id: cv.id || crypto.randomUUID(), createdAt: cv.createdAt || new Date().toISOString() });
    setCv(data);
    saveHistory(data);
    setHistoryCount(getHistory().length);
    setMsg("CV berhasil disimpan otomatis ke localStorage.");
    return true;
  };

  const makeCanvas = async () => {
    if (!preview.current) return null;

    const source = preview.current;
    const clone = source.cloneNode(true) as HTMLElement;
    const exportWidth = 794;

    const holder = document.createElement("div");
    holder.setAttribute("data-cvision-export-holder", "true");
    holder.style.position = "fixed";
    holder.style.left = "0";
    holder.style.top = "0";
    holder.style.width = `${exportWidth}px`;
    holder.style.minHeight = "1px";
    holder.style.opacity = "1";
    holder.style.pointerEvents = "none";
    holder.style.overflow = "visible";
    holder.style.zIndex = "2147483647";

    clone.id = "cv-export-area-clone";
    clone.classList.add("cv-export-mode");
    clone.style.width = `${exportWidth}px`;
    clone.style.maxWidth = "none";
    clone.style.minWidth = `${exportWidth}px`;
    clone.style.height = "auto";
    clone.style.maxHeight = "none";
    clone.style.minHeight = "0";
    clone.style.overflow = "visible";
    clone.style.transform = "none";

    holder.appendChild(clone);
    document.body.appendChild(holder);

    try {
      await document.fonts?.ready;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(null))));

      const rect = clone.getBoundingClientRect();
      const width = Math.ceil(Math.max(exportWidth, clone.scrollWidth, clone.offsetWidth, rect.width));
      const height = Math.ceil(Math.max(clone.scrollHeight, clone.offsetHeight, rect.height)) + 24;

      return await html2canvas(clone, {
        scale: 2,
        backgroundColor: null,
        useCORS: true,
        allowTaint: true,
        scrollX: 0,
        scrollY: 0,
        x: 0,
        y: 0,
        width,
        height,
        windowWidth: width,
        windowHeight: height,
      });
    } finally {
      holder.remove();
    }
  };

  const downloadImage = async () => {
    const ok = save();
    if (!ok) return;
    const canvas = await makeCanvas();
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `${safeFileName(cv.name)}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const downloadPDF = async () => {
    const ok = save();
    if (!ok) return;
    const canvas = await makeCanvas();
    if (!canvas) return;
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const pageCanvas = document.createElement("canvas");
    const pageCtx = pageCanvas.getContext("2d");
    if (!pageCtx) return;

    const pageHeightPx = Math.floor((canvas.width * pageHeight) / pageWidth);
    let renderedHeight = 0;
    let pageIndex = 0;

    while (renderedHeight < canvas.height) {
      const sliceHeight = Math.min(pageHeightPx, canvas.height - renderedHeight);
      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeight;
      pageCtx.clearRect(0, 0, pageCanvas.width, pageCanvas.height);
      pageCtx.drawImage(canvas, 0, renderedHeight, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);

      if (pageIndex > 0) pdf.addPage();
      const sliceImg = pageCanvas.toDataURL("image/png");
      const sliceMmHeight = (sliceHeight * pageWidth) / canvas.width;
      pdf.addImage(sliceImg, "PNG", 0, 0, imgWidth, Math.min(sliceMmHeight, pageHeight));

      renderedHeight += sliceHeight;
      pageIndex += 1;
    }

    pdf.save(`${safeFileName(cv.name)}.pdf`);
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[420px_1fr]">
      <section className="no-print space-y-5">
        <Card className="bg-primary">
          <CardHeader><CardTitle>Create CV</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2"><Badge>Sisa limit: {remaining}/10</Badge><Badge>Editable Preview</Badge></div>
            {msg ? <p className="rounded-xl border-2 border-black bg-white p-3 font-bold shadow-brutalSm">{msg}</p> : null}
            <div className="grid gap-2"><Label>Nama</Label><Input value={cv.name} onChange={(e) => update("name", e.target.value)} /></div>
            <div className="grid gap-2"><Label>Title / Profesi</Label><Input value={cv.title} onChange={(e) => update("title", e.target.value)} /></div>
            <div className="grid gap-2"><Label>Contact</Label><Input value={cv.contact} onChange={(e) => update("contact", e.target.value)} /></div>
            <div className="grid gap-2">
              <Label>Foto CV</Label>
              <Input type="file" accept="image/*" onChange={(e) => upload(e.target.files?.[0])} />
              <Select value={cv.photoStyle} onChange={(e) => update("photoStyle", e.target.value)}>
                {["Rounded", "Circle", "Box", "Frame", "Capsule", "Soft Shadow"].map((x) => <option key={x}>{x}</option>)}
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader><CardTitle>Ukuran Font Header</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            <FontSizeInput label="Nama" value={cv.fontSizes.name} onChange={(value) => updateFontSize("name", value)} />
            <FontSizeInput label="Profesi" value={cv.fontSizes.jobTitle} onChange={(value) => updateFontSize("jobTitle", value)} />
            <FontSizeInput label="Kontak" value={cv.fontSizes.contact} onChange={(value) => updateFontSize("contact", value)} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Section Standar</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <StandardSectionEditor title="Profile" text={cv.profile} textSize={cv.fontSizes.profileBody} titleSize={cv.fontSizes.profileTitle} onText={(value) => update("profile", value)} onTitleSize={(value) => updateFontSize("profileTitle", value)} onTextSize={(value) => updateFontSize("profileBody", value)} />
            <StandardSectionEditor title="Skill" text={cv.skills} textSize={cv.fontSizes.skillsBody} titleSize={cv.fontSizes.skillsTitle} onText={(value) => update("skills", value)} onTitleSize={(value) => updateFontSize("skillsTitle", value)} onTextSize={(value) => updateFontSize("skillsBody", value)} />
            <StandardSectionEditor title="Education" text={cv.education} textSize={cv.fontSizes.educationBody} titleSize={cv.fontSizes.educationTitle} onText={(value) => update("education", value)} onTitleSize={(value) => updateFontSize("educationTitle", value)} onTextSize={(value) => updateFontSize("educationBody", value)} />
            <StandardSectionEditor title="Experience" text={cv.experience} textSize={cv.fontSizes.experienceBody} titleSize={cv.fontSizes.experienceTitle} onText={(value) => update("experience", value)} onTitleSize={(value) => updateFontSize("experienceTitle", value)} onTextSize={(value) => updateFontSize("experienceBody", value)} />
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <div className="flex items-center justify-between gap-3"><CardTitle>Section Baru</CardTitle><Button type="button" size="sm" onClick={addSection}><Plus size={16} /> Tambah</Button></div>
          </CardHeader>
          <CardContent className="space-y-4">
            {cv.sections.map((section, index) => (
              <div key={section.id} className="rounded-2xl border-2 border-black bg-yellow-100 p-4 shadow-brutalSm">
                <div className="mb-3 flex items-center justify-between gap-3"><Badge>Card {index + 1}</Badge><Button type="button" variant="destructive" size="sm" onClick={() => deleteSection(section.id)}><Trash2 size={16} /></Button></div>
                <div className="grid gap-2">
                  <Label>Section Title</Label><Input value={section.title} onChange={(e) => updateSection(section.id, "title", e.target.value)} />
                  <Label>Isi Teks</Label><Textarea value={section.content} onChange={(e) => updateSection(section.id, "content", e.target.value)} />
                  <FontSizeInput label="Ukuran Title" value={section.titleSize || 18} onChange={(value) => updateSection(section.id, "titleSize", value)} />
                  <FontSizeInput label="Ukuran Isi" value={section.bodySize || 12} onChange={(value) => updateSection(section.id, "bodySize", value)} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-secondary">
          <CardHeader><CardTitle>Style</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <Label>Model CV</Label><Select value={cv.theme} onChange={(e) => update("theme", e.target.value)}>{cvThemes.map((x) => <option key={x}>{x}</option>)}</Select>
            <Label>Font Title</Label><Select value={cv.titleFont} onChange={(e) => update("titleFont", e.target.value)}>{titleFonts.map((x) => <option key={x}>{x}</option>)}</Select>
            <Label>Font Body</Label><Select value={cv.bodyFont} onChange={(e) => update("bodyFont", e.target.value)}>{bodyFonts.map((x) => <option key={x}>{x}</option>)}</Select>
            <Label>Style Background</Label><Select value={cv.bgStyle} onChange={(e) => update("bgStyle", e.target.value)}>{backgroundStyles.map((x) => <option key={x}>{x}</option>)}</Select>
            <Label>Warna Background</Label><Input type="color" value={cv.bgColor} onChange={(e) => update("bgColor", e.target.value)} />
            <div className="rounded-2xl border-2 border-black bg-white p-3 shadow-brutalSm">
              <label className="flex items-center gap-3 font-black">
                <Input
                  type="checkbox"
                  checked={cv.titleBgEnabled}
                  onChange={(e) => update("titleBgEnabled", e.target.checked)}
                  className="h-5 w-5"
                />
                Enable Background Title
              </label>
              {cv.titleBgEnabled ? (
                <div className="mt-3 grid gap-2">
                  <Label>Style Background Title</Label>
                  <Select value={cv.titleBgStyle} onChange={(e) => update("titleBgStyle", e.target.value)}>
                    {["Rounded", "Box"].map((x) => <option key={x}>{x}</option>)}
                  </Select>
                </div>
              ) : null}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Text Editor</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onMouseDown={(e) => e.preventDefault()} onClick={() => format("bold")}>Bold</Button>
              <Button size="sm" onMouseDown={(e) => e.preventDefault()} onClick={() => format("italic")}>Italic</Button>
              <Button size="sm" onMouseDown={(e) => e.preventDefault()} onClick={() => format("underline")}>Underline</Button>
              <Button size="sm" onMouseDown={(e) => e.preventDefault()} onClick={() => format("insertUnorderedList")}>List</Button>
            </div>
            <p className="mt-3 text-sm font-bold text-black/65">Klik teks di preview CV, blok teksnya, lalu tekan tombol editor di atas.</p>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Button onClick={save}><Save size={18} /> Simpan</Button>
          <Button variant="secondary" onClick={downloadImage}><FileImage size={18} /> Image</Button>
          <Button variant="secondary" onClick={downloadPDF}><FileText size={18} /> PDF</Button>
          <Button variant="destructive" onClick={() => setCv(blank)}><Trash2 size={18} /> Reset</Button>
        </div>
      </section>

      <section className="no-print flex min-w-0 justify-center pb-8 lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:items-start lg:overflow-y-auto">
        <div className="w-full max-w-[860px] p-2">
          <CVPreview cv={cv} previewRef={preview} updateHtml={updateHtml} updateSection={updateSection} />
        </div>
      </section>

      <section className="hidden print:block"><CVPreview cv={cv} previewRef={preview} updateHtml={updateHtml} updateSection={updateSection} /></section>

      {crop ? (
        <div className="crop-backdrop no-print">
          <div className="crop-modal">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div><h3 className="text-2xl font-black">Crop Foto 1:1</h3><p className="text-sm font-bold text-black/65">Gambar tampil utuh dulu, lalu atur crop 1:1.</p></div>
              <Button type="button" variant="destructive" size="sm" onClick={() => setCrop(null)}><X size={18} /></Button>
            </div>
            <div className="crop-box" style={{ "--crop-x": `${crop.x}px`, "--crop-y": `${crop.y}px`, "--crop-zoom": String(crop.zoom) } as React.CSSProperties}><img src={crop.src} alt="Crop foto CV" /></div>
            <div className="grid gap-3">
              <Label>Zoom</Label><Input type="range" min="1" max="2.6" step="0.05" value={crop.zoom} onChange={(e) => setCrop((prev) => prev ? { ...prev, zoom: Number(e.target.value) } : prev)} />
              <Label>Geser Horizontal</Label><Input type="range" min="-100" max="100" step="1" value={crop.x} onChange={(e) => setCrop((prev) => prev ? { ...prev, x: Number(e.target.value) } : prev)} />
              <Label>Geser Vertikal</Label><Input type="range" min="-100" max="100" step="1" value={crop.y} onChange={(e) => setCrop((prev) => prev ? { ...prev, y: Number(e.target.value) } : prev)} />
              <div className="mt-2 flex flex-wrap gap-3"><Button type="button" onClick={applyCrop}><Check size={18} /> Pakai Foto</Button><Button type="button" variant="secondary" onClick={() => setCrop((prev) => prev ? { ...prev, zoom: 1, x: 0, y: 0 } : prev)}><RotateCcw size={18} /> Reset Crop</Button></div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FontSizeInput({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-3"><Label>{label}</Label><span className="rounded-lg border-2 border-black bg-white px-2 py-1 text-xs font-black">{value}px</span></div>
      <Input type="range" min="8" max="72" step="1" value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

function StandardSectionEditor({ title, text, titleSize, textSize, onText, onTitleSize, onTextSize }: { title: string; text: string; titleSize: number; textSize: number; onText: (value: string) => void; onTitleSize: (value: number) => void; onTextSize: (value: number) => void }) {
  return (
    <div className="grid gap-2 rounded-2xl border-2 border-black bg-white p-3 shadow-brutalSm">
      <Label>{title}</Label>
      <Textarea value={text} onChange={(e) => onText(e.target.value)} />
      <FontSizeInput label="Ukuran Title" value={titleSize} onChange={onTitleSize} />
      <FontSizeInput label="Ukuran Isi" value={textSize} onChange={onTextSize} />
    </div>
  );
}

export function CVPreview({
  cv,
  previewRef,
  updateHtml,
  updateSection,
  readonly = false,
}: {
  cv: CVData;
  previewRef?: RefObject<HTMLDivElement | null>;
  updateHtml?: (key: keyof CVData, value: string) => void;
  updateSection?: (id: string, key: keyof ExtraSection, value: string | number) => void;
  readonly?: boolean;
}) {
  const data = normalizeCV(cv);
  const isSidebar = data.theme === "Sidebar";
  const editable = !readonly;

  return (
    <div className="cv-preview-shell">
      <div id="cv-export-area" ref={previewRef} style={{ backgroundColor: data.bgColor, fontFamily: data.bodyFont }} className={`${bgClass(data.bgStyle)} cv-page rounded-none border border-black bg-white p-10 shadow-none`}>
        <div className={`cv-page-content ${isSidebar ? "cv-theme-sidebar" : ""}`}>
          <div className={isSidebar ? "rounded-3xl border-2 border-black bg-white/75 p-4 shadow-brutalSm" : ""}>
            <div className={themeHeaderClass(data.theme)}>
              <div className="cv-header-row flex items-start gap-7">
                <div className={`cv-photo grid h-28 w-28 shrink-0 place-items-center overflow-hidden border-2 border-black bg-white ${photoClass(data.photoStyle)}`}>
                  {data.photo ? <img src={data.photo} alt="Foto CV" className="h-full w-full object-cover" /> : <div className="font-black">PHOTO</div>}
                </div>
                <div className="min-w-0 flex-1">
                  <h1 contentEditable={editable} suppressContentEditableWarning style={{ fontFamily: data.titleFont, fontSize: data.fontSizes.name }} className="cv-editable font-black leading-none" onBlur={(e) => updateHtml?.("name", e.currentTarget.innerText)}>{data.name}</h1>
                  <p contentEditable={editable} suppressContentEditableWarning style={{ fontSize: data.fontSizes.jobTitle }} className="cv-editable mt-3 font-black" onBlur={(e) => updateHtml?.("title", e.currentTarget.innerText)}>{data.title}</p>
                  <p contentEditable={editable} suppressContentEditableWarning style={{ fontSize: data.fontSizes.contact }} className="cv-editable mt-4 font-bold leading-7" onBlur={(e) => updateHtml?.("contact", e.currentTarget.innerText)}>{data.contact}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="cv-main-sections">
            <EditableSection title="Profile" value={data.profile} onChange={(value) => updateHtml?.("profile", value)} titleFont={data.titleFont} titleBgEnabled={data.titleBgEnabled} titleBgStyle={data.titleBgStyle} titleSize={data.fontSizes.profileTitle} bodySize={data.fontSizes.profileBody} editable={editable} />
            <EditableSection title="Skill" value={data.skills} onChange={(value) => updateHtml?.("skills", value)} titleFont={data.titleFont} titleBgEnabled={data.titleBgEnabled} titleBgStyle={data.titleBgStyle} titleSize={data.fontSizes.skillsTitle} bodySize={data.fontSizes.skillsBody} editable={editable} />
            <EditableSection title="Education" value={data.education} onChange={(value) => updateHtml?.("education", value)} titleFont={data.titleFont} titleBgEnabled={data.titleBgEnabled} titleBgStyle={data.titleBgStyle} titleSize={data.fontSizes.educationTitle} bodySize={data.fontSizes.educationBody} editable={editable} />
            <EditableSection title="Experience" value={data.experience} onChange={(value) => updateHtml?.("experience", value)} titleFont={data.titleFont} titleBgEnabled={data.titleBgEnabled} titleBgStyle={data.titleBgStyle} titleSize={data.fontSizes.experienceTitle} bodySize={data.fontSizes.experienceBody} editable={editable} />
            {data.sections.map((section) => (
              <EditableSection key={section.id} title={section.title} value={section.content} titleFont={data.titleFont} titleBgEnabled={data.titleBgEnabled} titleBgStyle={data.titleBgStyle} editableTitle editable={editable} titleSize={section.titleSize || 18} bodySize={section.bodySize || 12} onTitleChange={(value) => updateSection?.(section.id, "title", value)} onChange={(value) => updateSection?.(section.id, "content", value)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EditableSection({
  title,
  value,
  onChange,
  titleFont,
  titleSize,
  bodySize,
  titleBgEnabled,
  titleBgStyle,
  editable = true,
  editableTitle = false,
  onTitleChange,
}: {
  title: string;
  value: string;
  onChange: (value: string) => void;
  titleFont: string;
  titleSize: number;
  bodySize: number;
  titleBgEnabled: boolean;
  titleBgStyle: string;
  editable?: boolean;
  editableTitle?: boolean;
  onTitleChange?: (value: string) => void;
}) {
  const titleBgClass = titleBgEnabled
    ? titleBgStyle === "Box"
      ? "inline-block border-2 border-black bg-white px-3 py-1 shadow-brutalSm"
      : "inline-block rounded-2xl border-2 border-black bg-white px-4 py-1 shadow-brutalSm"
    : "inline-block";

  return (
    <section className="mt-8">
      <h2
        contentEditable={editable && editableTitle}
        suppressContentEditableWarning
        style={{ fontFamily: titleFont, fontSize: titleSize }}
        className={`cv-editable mb-3 font-black ${titleBgClass}`}
        onBlur={(e) => onTitleChange?.(e.currentTarget.innerText)}
      >
        {title}
      </h2>
      <div
        contentEditable={editable}
        suppressContentEditableWarning
        style={{ fontSize: bodySize }}
        className="cv-editable rich-editor min-h-10 whitespace-pre-wrap font-semibold leading-7"
        onBlur={(e) => onChange(e.currentTarget.innerHTML)}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    </section>
  );
}

function photoClass(style: string) {
  if (style === "Circle") return "rounded-full";
  if (style === "Box") return "rounded-none";
  if (style === "Frame") return "rounded-xl p-2 shadow-brutalSm";
  if (style === "Capsule") return "rounded-[999px]";
  if (style === "Soft Shadow") return "rounded-3xl shadow-brutalSm";
  return "rounded-3xl";
}

function themeHeaderClass(theme: string) {
  if (theme === "Classic") return "border-b-4 border-black pb-6";
  if (theme === "Retro") return "rounded-2xl border-2 border-black bg-yellow-200 p-6 shadow-brutalSm";
  if (theme === "Creative") return "rotate-[-1deg] rounded-3xl border-2 border-black bg-primary p-6 shadow-brutalSm";
  if (theme === "Executive") return "rounded-none border-y-4 border-black py-6";
  if (theme === "Arabic Clean") return "rounded-3xl border-2 border-black bg-white/80 p-6 shadow-brutalSm";
  if (theme === "Editorial") return "border-l-8 border-black pl-6";
  return "";
}
