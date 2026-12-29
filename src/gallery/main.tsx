import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/source-serif-4/400.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "@/styles/zeo-brutalist.css";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { toast } from "sonner";

const APPS = [
  { id: "zeroemployee", label: "zeroemployee.org" },
  { id: "openagentinbox", label: "OpenAgentInbox" },
  { id: "openpassword", label: "OpenPassword" },
  { id: "harnessdoctor", label: "HarnessDoctor" },
  { id: "opendynamics", label: "OpenDynamics" },
  { id: "nonlinear", label: "Nonlinear" },
] as const;

function Gallery() {
  const initial = new URLSearchParams(window.location.search).get("app");
  const [app, setApp] = useState<string>(APPS.some((a) => a.id === initial) ? initial! : "zeroemployee");
  document.documentElement.dataset.zeoApp = app;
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
        <h2 id="g-card" className="text-2xl font-bold uppercase">Card and form</h2>
        <Card className="max-w-md space-y-4">
          <CardTitle>First signed release pending</CardTitle>
          <div className="space-y-2">
            <Label htmlFor="g-email">Release notice email</Label>
            <Input id="g-email" type="email" placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="g-note">Note</Label>
            <Textarea id="g-note" placeholder="What are you building?" />
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="g-agree" />
            <Label htmlFor="g-agree">Email me when it ships</Label>
          </div>
          <Button onClick={() => toast("Noted. Nothing is sent from this gallery.")}>Notify me</Button>
        </Card>
      </section>

      <section aria-labelledby="g-nav" className="space-y-4">
        <h2 id="g-nav" className="text-2xl font-bold uppercase">Tabs, accordion, command</h2>
        <Tabs defaultValue="install">
          <TabsList>
            <TabsTrigger value="install">Install</TabsTrigger>
            <TabsTrigger value="verify">Verify</TabsTrigger>
            <TabsTrigger value="license">License</TabsTrigger>
          </TabsList>
          <TabsContent value="install">Release pending: no signed artifact is published yet.</TabsContent>
          <TabsContent value="verify">Hashes appear here only once a release is signed.</TabsContent>
          <TabsContent value="license">Shown as one of the exact three license tiers.</TabsContent>
        </Tabs>
        <Accordion type="single" collapsible className="max-w-xl">
          <AccordionItem value="a"><AccordionTrigger>What changes per product?</AccordionTrigger><AccordionContent>Only the accent color tokens.</AccordionContent></AccordionItem>
          <AccordionItem value="b"><AccordionTrigger>What never changes?</AccordionTrigger><AccordionContent>Layout, borders, shadows, radius, type and focus rings.</AccordionContent></AccordionItem>
        </Accordion>
        <Command className="max-w-md">
          <CommandInput placeholder="Search products" />
          <CommandList>
            <CommandEmpty>No match</CommandEmpty>
            {APPS.map((a) => <CommandItem key={a.id} value={a.label} onSelect={() => choose(a.id)}>{a.label}</CommandItem>)}
          </CommandList>
        </Command>
      </section>

      <section aria-labelledby="g-data" className="space-y-4">
        <h2 id="g-data" className="text-2xl font-bold uppercase">Table, alert, progress, overlays</h2>
        <Table>
          <TableHeader><TableRow><TableHead>Product</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>
            {APPS.map((a) => <TableRow key={a.id}><TableCell>{a.label}</TableCell><TableCell><Badge variant="soft">Release pending</Badge></TableCell></TableRow>)}
          </TableBody>
        </Table>
        <Alert variant="accent"><AlertTitle>Update available</AlertTitle><AlertDescription>Same pattern in every product.</AlertDescription></Alert>
        <Alert variant="danger"><AlertTitle>Sign-in failed</AlertTitle><AlertDescription>Check your passphrase and try again.</AlertDescription></Alert>
        <Progress value={60} aria-label="Install progress" />
        <div className="max-w-md space-y-2" role="status" aria-label="Loading example">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <div className="flex flex-wrap gap-4">
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
            <DialogContent>
              <DialogTitle>Confirm update</DialogTitle>
              <DialogDescription>Dialogs look identical in every ZEO product.</DialogDescription>
            </DialogContent>
          </Dialog>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild><Button variant="outline">Hover or focus</Button></TooltipTrigger>
              <TooltipContent>Same tooltip everywhere</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </section>
      <Toaster />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);
