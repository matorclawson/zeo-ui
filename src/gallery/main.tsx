import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/zeo-brutalist.css";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const APPS = [
  { id: "zeroemployee", label: "zeroemployee.org" },
  { id: "openagentinbox", label: "OpenAgentInbox" },
  { id: "openpassword", label: "OpenPassword" },
  { id: "harnessdoctor", label: "HarnessDoctor" },
  { id: "opendynamics", label: "OpenDynamics" },
  { id: "nonlinear", label: "Nonlinear" },
] as const;

function Gallery() {
  const [app, setApp] = useState<string>("zeroemployee");
  const choose = (id: string) => {
    setApp(id);
    document.documentElement.dataset.zeoApp = id;
  };
  return (
    <main className="mx-auto max-w-5xl space-y-10 p-6">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold uppercase tracking-tight">ZEO UI lookdev</h1>
        <p className="font-serif text-lg">One component set. Only the accent changes between products.</p>
        <div role="group" aria-label="Product accent" className="flex flex-wrap gap-3">
          {APPS.map((a) => (
            <Button key={a.id} variant={app === a.id ? "primary" : "outline"} size="sm" aria-pressed={app === a.id} onClick={() => choose(a.id)}>
              {a.label}
            </Button>
          ))}
        </div>
      </header>

      <section aria-labelledby="g-buttons" className="space-y-4">
        <h2 id="g-buttons" className="text-2xl font-bold uppercase">Button</h2>
        <div className="flex flex-wrap gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section aria-labelledby="g-badges" className="space-y-4">
        <h2 id="g-badges" className="text-2xl font-bold uppercase">Badge</h2>
        <div className="flex flex-wrap gap-3">
          <Badge variant="accent">Accent</Badge>
          <Badge variant="soft">Soft</Badge>
          <Badge variant="ink">Ink</Badge>
          <Badge>Outline</Badge>
        </div>
      </section>

      <section aria-labelledby="g-card" className="space-y-4">
        <h2 id="g-card" className="text-2xl font-bold uppercase">Card and Input</h2>
        <Card className="max-w-md space-y-4">
          <CardTitle>First signed release pending</CardTitle>
          <label className="block space-y-2 text-sm font-semibold uppercase" htmlFor="g-email">
            Release notice email
            <Input id="g-email" type="email" placeholder="you@example.com" />
          </label>
          <Button>Notify me</Button>
        </Card>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);
