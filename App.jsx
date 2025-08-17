import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ShieldHalf, Tooth, Baby, Sparkles, GraduationCap, Link as LinkIcon, ClipboardList } from "lucide-react";

// === CONFIG ===
const STUDENT_NAME = "YourLastName YourFirstName"; // ← replace with your name
const AUDIENCE = "Public"; // Public or Dental Professionals
const TOPIC = "Importance of Prevention for High‑Caries‑Risk Children";

export default function CariesPreventionSite() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Hero />
      <KeyActions />
      <WhyItMatters />
      <SocialDeterminants />
      <SealantsAndFluoride />
      <DentalHome />
      <MythBuster />
      <FindCare />
      <References />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-sm font-medium mb-4">Community‑Based Educational Project</span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
            Healthy Smiles, Strong Starts
          </h1>
          <p className="mt-4 text-lg text-gray-700">
            Practical, evidence‑based steps families can use to prevent tooth decay in babies, kids, and teens—especially when a child is at high risk for cavities.
          </p>
          <ul className="mt-6 text-sm text-gray-600 space-y-1">
            <li><strong>Student:</strong> {STUDENT_NAME}</li>
            <li><strong>Audience:</strong> {AUDIENCE}</li>
            <li><strong>Topic:</strong> {TOPIC}</li>
            <li><strong>Modality:</strong> Website</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <PrintButton />
            <a href="#references" className="text-sm underline inline-flex items-center gap-1"><LinkIcon className="h-4 w-4"/>Skip to references</a>
          </div>
        </div>
        <div className="">
          <Illustration />
        </div>
      </div>
    </section>
  );
}

function Illustration(){
  return (
    <div className="aspect-[4/3] rounded-2xl border bg-gradient-to-br from-blue-50 to-teal-50 grid place-items-center">
      <div className="flex items-center gap-4">
        <Tooth className="h-16 w-16"/>
        <ShieldHalf className="h-16 w-16"/>
        <Sparkles className="h-16 w-16"/>
      </div>
    </div>
  )
}

function PrintButton(){
  return (
    <Button onClick={() => window.print()} className="rounded-2xl text-sm">Print/Save as PDF</Button>
  );
}

function KeyActions() {
  const items = [
    {
      icon: <Sparkles className="h-6 w-6" />, title: "Brush 2x daily with fluoride",
      detail: (
        <>
          For children under 3 years: use a thin <em>smear (grain‑of‑rice size)</em> of fluoride toothpaste. For ages 3–6: use a <em>pea‑sized</em> amount. Supervise brushing and help kids spit, not swallow.
          <Ref id="ada-toothpaste"/>
        </>
      )
    },
    {
      icon: <ClipboardList className="h-6 w-6" />, title: "Get fluoride varnish if high risk",
      detail: (
        <>
          Primary care clinicians and dentists can apply fluoride varnish to children’s teeth beginning when the first tooth appears; it helps prevent decay in high‑risk kids.
          <Ref id="uspstf-varnish"/>
        </>
      )
    },
    {
      icon: <ShieldHalf className="h-6 w-6" />, title: "Ask about sealants on molars",
      detail: (
        <>
          Sealants protect the pits and grooves of back teeth and can prevent most cavities on chewing surfaces for years.
          <Ref id="cdc-sealants"/>
        </>
      )
    },
    {
      icon: <Baby className="h-6 w-6" />, title: "Establish a dental home by age 1",
      detail: (
        <>
          A regular dental home supports prevention, anticipatory guidance, and timely care—especially important for children at higher risk.
          <Ref id="aapd-dentalhome"/>
        </>
      )
    },
  ];

  return (
    <section className="bg-gray-50 py-10">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it, i) => (
          <Card key={i} className="rounded-2xl shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white border">{it.icon}</div>
                <CardTitle className="text-base">{it.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-gray-700 leading-relaxed">{it.detail}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function WhyItMatters(){
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-2xl font-bold">Why prevention matters</h2>
          <p className="mt-4 text-gray-700">
            Tooth decay is the most common chronic disease of childhood. It can affect eating, sleep, learning, and overall well‑being. The good news: simple, consistent steps at home and regular preventive dental care dramatically lower risk—especially for children with higher caries risk.
          </p>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>Brush morning and night with fluoride toothpaste; floss where teeth touch.</li>
            <li>Limit frequent sipping on sugary drinks and snacks; offer water between meals.</li>
            <li>Keep up regular checkups for prevention and individualized guidance.</li>
          </ul>
        </div>
        <TipsList />
      </div>
    </section>
  )
}

function TipsList(){
  const tips = [
    "Start brushing as soon as the first tooth appears.",
    "Lift the lip monthly to spot white‑chalky areas or brown spots; call your dentist if you see changes.",
    "Use a small, soft brush; angle bristles toward the gumline.",
    "Make brushing fun: play a 2‑minute song and brush together.",
  ];
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Quick home tips</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="list-decimal pl-5 space-y-2 text-gray-700">
          {tips.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

function SocialDeterminants(){
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-2xl font-bold">Social determinants of oral health</h2>
        <p className="mt-4 text-gray-700">
          Factors beyond the mouth influence a child’s cavity risk. Addressing these can make prevention doable for every family:
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <SDHCard title="Insurance & cost" text={
            <>Medicaid/CHIP often cover checkups, fluoride, and sealants for kids. If you qualify, enroll and use your benefits early.<Ref id="cdc-sealant-programs"/></>
          }/>
          <SDHCard title="Transportation & time" text={
            <>Ask clinics about evening or weekend hours, or school‑based sealant programs. Many community clinics help with transport.
            </>
          }/>
          <SDHCard title="Language & trust" text={
            <>Request interpreters and culturally tailored education; a consistent dental home builds ongoing, trusted care.<Ref id="aapd-dentalhome"/></>
          }/>
        </div>
      </div>
    </section>
  )
}

function SDHCard({title, text}:{title:string, text:React.ReactNode}){
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader><CardTitle className="text-lg">{title}</CardTitle></CardHeader>
      <CardContent className="text-gray-700 text-sm">{text}</CardContent>
    </Card>
  )
}

function SealantsAndFluoride(){
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2"><ShieldHalf className="h-6 w-6"/> Sealants & fluoride: extra protection</h2>
          <p className="mt-4 text-gray-700">
            For kids at higher risk, topical fluoride (toothpaste, varnish) and dental sealants offer strong, proven protection.
          </p>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>Sealants on permanent molars can prevent most chewing‑surface cavities for several years.<Ref id="cdc-sealants"/></li>
            <li>Fluoride varnish applications in primary care and dental settings reduce decay in young children.<Ref id="uspstf-varnish"/></li>
          </ul>
        </div>
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Talk with your dentist about:</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700 text-sm">
            <ul className="list-disc pl-5 space-y-2">
              <li>Your child’s specific caries risk and personalized plan.<Ref id="aapd-cra"/></li>
              <li>Timing for sealants on first and second permanent molars.</li>
              <li>Fluoride varnish schedule and toothpaste use at home.<Ref id="ada-toothpaste"/></li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function DentalHome(){
  return (
    <section className="bg-gray-50 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-2xl font-bold flex items-center gap-2"><GraduationCap className="h-6 w-6"/> Build a lifelong dental home</h2>
        <p className="mt-4 text-gray-700">
          Establishing a dental home by the first birthday supports prevention, timely treatment, and coordinated care for children—including those with special health care needs.
          <Ref id="aapd-dentalhome"/>
        </p>
      </div>
    </section>
  )
}

function MythBuster(){
  const qas = [
    {q:"Baby teeth don’t matter much.", a:"They matter a lot! Cavities in baby teeth can hurt, spread, and affect eating, sleep, and adult teeth. Early prevention protects now and later."},
    {q:"Fluoride is unsafe for kids.", a:"Using the right amounts is safe and effective. Use a smear (under 3) or pea‑sized (3–6) of fluoride toothpaste and help kids spit after brushing."},
    {q:"Sealants trap decay.", a:"Sealants placed on clean teeth by dental professionals protect the grooves from food and germs and lower new cavities."},
  ];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <h2 className="text-2xl font-bold">Myth vs. fact</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {qas.map((item, i) => (
          <Card key={i} className="rounded-2xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{item.q}</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-700 text-sm">
              {item.a}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

function FindCare(){
  return (
    <section className="bg-blue-50 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-2xl font-bold">Find low‑ or no‑cost dental care</h2>
        <p className="mt-4 text-gray-700">Resources for families:</p>
        <ul className="mt-3 list-disc pl-5 text-sm text-blue-800">
          <li><a className="underline" href="https://findahealthcenter.hrsa.gov" target="_blank" rel="noreferrer">HRSA Find a Health Center</a> (community clinics)</li>
          <li><a className="underline" href="https://www.medicaid.gov/medicaid/benefits/dental-care/index.html" target="_blank" rel="noreferrer">Medicaid/CHIP dental benefits</a></li>
          <li>Ask your school about school‑based sealant programs.
            <Ref id="cdc-sealant-programs"/>
          </li>
        </ul>
      </div>
    </section>
  )
}

function References(){
  return (
    <section id="references" className="mx-auto max-w-6xl px-6 py-16 print:break-inside-avoid">
      <h2 className="text-2xl font-bold">References (AMA style)</h2>
      <ol className="mt-4 space-y-3 text-sm text-gray-800">
        <li id="ref-ada-toothpaste">
          American Dental Association. <em>Toothpastes</em>. Updated July 15, 2025. Accessed {today()}. https://www.ada.org/resources/ada-library/oral-health-topics/toothpastes
        </li>
        <li id="ref-uspstf-varnish">
          US Preventive Services Task Force. <em>Prevention of Dental Caries in Children Younger Than 5 Years: Screening and Interventions</em>. Published December 7, 2021. Accessed {today()}. https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/prevention-of-dental-caries-in-children-younger-than-age-5-years-screening-and-interventions1
        </li>
        <li id="ref-cdc-sealants">
          Centers for Disease Control and Prevention. <em>Dental Sealant Facts</em>. Updated May 15, 2024. Accessed {today()}. https://www.cdc.gov/oral-health/data-research/facts-stats/fast-facts-dental-sealants.html
        </li>
        <li>
          American Academy of Pediatric Dentistry. <em>Caries‑Risk Assessment and Management for Infants, Children, and Adolescents</em>. In: <em>Reference Manual of Pediatric Dentistry</em>. 2024–2025:306‑312. Accessed {today()}. https://www.aapd.org/research/oral-health-policies--recommendations/caries-risk-assessment-and-management-for-infants-children-and-adolescents/
        </li>
        <li id="ref-aapd-dentalhome">
          American Academy of Pediatric Dentistry. <em>Policy on the Dental Home</em>. Updated 2024–2025. Accessed {today()}. https://www.aapd.org/research/oral-health-policies--recommendations/Dental-home-2/
        </li>
        <li>
          American Dental Association. <em>Fluoride: Topical and Systemic Supplements</em>. Updated June 14, 2023. Accessed {today()}. https://www.ada.org/resources/ada-library/oral-health-topics/fluoride-topical-and-systemic-supplements
        </li>
      </ol>
      <p className="mt-6 text-xs text-gray-600">This site is educational and does not replace advice from your child’s dentist or physician.</p>
    </section>
  )
}

function Footer(){
  return (
    <footer className="border-t py-8">
      <div className="mx-auto max-w-6xl px-6 text-sm text-gray-600 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} {STUDENT_NAME}. DMD 6060 Community‑Based Organization Educational Project.</p>
        <p className="print:hidden">Tip: Use the “Print/Save as PDF” button at the top to export this page for ExamSoft.</p>
      </div>
    </footer>
  )
}

function Ref({id}:{id: "ada-toothpaste"|"uspstf-varnish"|"cdc-sealants"|"aapd-dentalhome"|"cdc-sealant-programs"|"aapd-cra"}){
  const map: Record<string, string> = {
    "ada-toothpaste": "See ADA toothpaste guidance (Ref 1).",
    "uspstf-varnish": "See USPSTF varnish guidance (Ref 2).",
    "cdc-sealants": "See CDC sealant facts (Ref 3).",
    "aapd-dentalhome": "See AAPD dental home policy (Ref 5).",
    "cdc-sealant-programs": "See CDC school sealant programs (Ref 3).",
    "aapd-cra": "See AAPD caries risk assessment (Ref 4).",
  };
  return <span className="ml-1 align-middle text-xs text-blue-700">[{map[id]}]</span>;
}

function today(){
  try{ return new Date().toLocaleDateString(); } catch { return ""; }
}

// Print styles
const style = document.createElement('style');
style.innerHTML = `@media print{ a{ text-decoration: none } .print\\:hidden{ display:none } }`;
document.head.appendChild(style);
