// src/app/page.tsx
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { OrgActions } from "./components/OrgActions";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <OrgActions />
      </main>
    </div>
  );
}
