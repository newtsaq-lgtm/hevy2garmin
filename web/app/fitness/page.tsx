"use client";
import { useState } from "react";
import { sample, progress } from "@/lib/fitness/sample";
const sections = ["Overview","Training","Body","Nutrition","Recovery","Goals","Journal","Reports"] as const;
type Section = typeof sections[number];
export default function FitnessPage() {
  const [section,setSection] = useState<Section>("Overview");
  const metrics = section === "Body" ? [["Weight",sample.weight+" lb"],["Muscle",sample.muscle+" lb"],["Body fat",sample.fat+"%"]] :
    section === "Recovery" ? [["Sleep",sample.sleep+" h"],["Steps",sample.steps.toLocaleString()]] :
    section === "Nutrition" ? [["Calories",sample.calories+" kcal"],["Protein",sample.protein+" g"]] :
    [["Weight",sample.weight+" lb"],["Sleep",sample.sleep+" h"],["Training","3 sessions"],["Calories",sample.calories+" kcal"]];
  return <main className="mx-auto max-w-6xl p-4 md:p-8">
    <header className="mb-6"><h1 className="text-3xl font-bold">Fitness HQ</h1><p className="text-sm text-teal">Development sandbox · Fictional sample data · Live sync blocked</p></header>
    <div className="grid gap-5 md:grid-cols-[180px_1fr]">
      <nav aria-label="Fitness sections" className="flex flex-wrap gap-2 md:flex-col">
        {sections.map(s=><button key={s} aria-pressed={section===s} onClick={()=>setSection(s)} className={`rounded-lg border border-border p-3 text-left ${section===s?"bg-surface-elevated font-bold":"bg-base"}`}>{s}</button>)}
      </nav>
      <section className="min-w-0 space-y-5"><h2 className="text-2xl font-semibold">{section}</h2>
      {["Overview","Body","Recovery","Nutrition"].includes(section) && <div className="grid grid-cols-2 gap-3">{metrics.map(([label,value])=><div key={label} className="rounded-xl border border-border bg-surface-elevated p-4"><p className="text-sm">{label}</p><p className="text-2xl font-bold">{value}</p></div>)}</div>}
      {["Overview","Training"].includes(section) && <div className="rounded-xl border border-border p-4"><h3 className="font-semibold">Weekly training sets</h3>{sample.sessions.map(s=><div key={s.day} className="mt-3"><p>{s.day}: {s.sets} sets</p><div className="h-2 rounded bg-surface-elevated"><div className="h-2 rounded bg-teal" style={{width:progress(s.sets,20)+"%"}}/></div></div>)}</div>}
      {section==="Body" && <div className="rounded-xl border border-border p-4"><h3>Sample weight trend</h3><svg viewBox="0 0 300 100" role="img" aria-label="Fictional weight trend decreasing from 185 to 182 pounds" className="w-full max-w-md"><polyline fill="none" stroke="currentColor" strokeWidth="3" points={sample.weightHistory.map((v,i)=>`${10+i*56},${10+(185-v)*25}`).join(" ")}/></svg></div>}
      {section==="Nutrition" && <div className="rounded-xl border border-border p-4">{[["Calories",sample.calories,sample.calorieTarget],["Protein",sample.protein,sample.proteinTarget]].map(([label,value,target])=><div key={label} className="mb-3"><p>{label}: {value} / {target}</p><progress className="w-full" value={progress(Number(value),Number(target))} max={100}/></div>)}</div>}
      {["Goals","Journal","Reports"].includes(section) && <p className="rounded-xl border border-border p-4">Module planned. No live records or editing in this release.</p>}
      </section>
    </div>
  </main>;
}
