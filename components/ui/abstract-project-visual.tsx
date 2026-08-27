"use client";

import { LayoutDashboard, Smartphone, CheckSquare } from "lucide-react";

interface AbstractVisualProps {
  type: "saas" | "mobile" | "todo";
}

export function AbstractProjectVisual({ type }: AbstractVisualProps) {
  if (type === "saas") {
    return (
      <div className="w-full h-full min-h-[300px] md:min-h-[400px] bg-card rounded-xl border border-border shadow-2xl overflow-hidden flex flex-col relative group">
        <div className="h-10 border-b border-border bg-muted/50 flex items-center px-4 space-x-2">
          <div className="flex space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-border" />
            <div className="w-3 h-3 rounded-full bg-border" />
            <div className="w-3 h-3 rounded-full bg-border" />
          </div>
          <div className="mx-auto flex items-center text-xs text-muted-foreground font-medium">
            <LayoutDashboard className="w-3 h-3 mr-1.5" />
            Dashboard
          </div>
        </div>
        <div className="flex-1 flex p-4 gap-4">
          <div className="w-48 h-full bg-muted/30 rounded-lg hidden sm:block border border-border/50 space-y-3 p-3">
            <div className="h-4 w-full bg-muted rounded" />
            <div className="h-4 w-3/4 bg-muted rounded" />
            <div className="h-4 w-5/6 bg-muted rounded" />
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex justify-between items-center h-12 bg-muted/30 rounded-lg border border-border/50 px-4">
               <div className="h-4 w-32 bg-muted rounded" />
               <div className="h-8 w-24 bg-primary/20 rounded-md" />
            </div>
            <div className="flex-1 bg-muted/30 rounded-lg border border-border/50 flex items-center justify-center relative overflow-hidden">
                {/* Abstract Data Viz */}
                <div className="absolute inset-0 flex items-end justify-between px-8 pt-12 pb-4 opacity-50">
                    {[40, 70, 45, 90, 65, 85, 60].map((h, i) => (
                        <div key={i} className="w-8 bg-primary/30 rounded-t-sm" style={{ height: `${h}%` }} />
                    ))}
                </div>
                <div className="z-10 text-muted-foreground/50 font-medium text-sm border border-border/50 bg-background/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    Abstract UI Representation
                </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "mobile") {
    return (
      <div className="w-full h-full min-h-[300px] md:min-h-[400px] bg-background/50 flex items-center justify-center p-8 relative">
        <div className="w-64 h-[450px] bg-card rounded-[2.5rem] border-8 border-muted shadow-2xl overflow-hidden flex flex-col relative">
          {/* Notch */}
          <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
            <div className="w-24 h-5 bg-muted rounded-b-xl" />
          </div>
          
          <div className="flex-1 bg-gradient-to-b from-blue-500/10 to-background flex flex-col p-6 pt-12 gap-6 relative">
             <div className="flex justify-between items-center">
                 <div className="h-6 w-1/2 bg-foreground/10 rounded" />
                 <Smartphone className="w-5 h-5 text-foreground/30" />
             </div>
             
             {/* Mood Cards */}
             <div className="grid grid-cols-2 gap-3">
                 <div className="h-24 bg-primary/20 rounded-xl border border-primary/20 flex flex-col justify-end p-3">
                    <div className="h-3 w-3/4 bg-primary/40 rounded mb-1" />
                    <div className="h-2 w-1/2 bg-primary/30 rounded" />
                 </div>
                 <div className="h-24 bg-muted/50 rounded-xl border border-border/50 flex flex-col justify-end p-3">
                    <div className="h-3 w-3/4 bg-foreground/10 rounded mb-1" />
                    <div className="h-2 w-1/2 bg-foreground/10 rounded" />
                 </div>
             </div>
             
             <div className="flex-1 bg-card rounded-xl border border-border shadow-sm flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                 <div className="z-10 text-muted-foreground/50 font-medium text-xs border border-border/50 bg-background/50 backdrop-blur-sm px-2 py-1 rounded-full text-center">
                    Abstract UI<br/>Representation
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "todo") {
    return (
      <div className="w-full h-full min-h-[300px] md:min-h-[400px] bg-card rounded-xl border border-border shadow-2xl overflow-hidden flex flex-col items-center justify-center p-8 relative">
        <div className="w-full max-w-md bg-background border border-border rounded-xl shadow-lg flex flex-col overflow-hidden">
            <div className="bg-muted/50 p-4 border-b border-border flex items-center justify-between">
                <div className="font-medium text-sm flex items-center">
                    <CheckSquare className="w-4 h-4 mr-2 text-primary" />
                    Tasks
                </div>
                <div className="h-6 w-16 bg-primary/20 rounded-full" />
            </div>
            <div className="p-4 space-y-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center space-x-3 p-3 rounded-lg border border-border/50 bg-muted/20">
                        <div className={`w-4 h-4 rounded border ${i === 2 ? 'bg-primary border-primary' : 'border-border'}`} />
                        <div className={`h-3 rounded ${i === 2 ? 'w-1/2 bg-muted-foreground/30 line-through' : 'w-3/4 bg-foreground/60'}`} />
                    </div>
                ))}
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-muted-foreground/50 font-medium text-sm border border-border/50 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                Abstract UI Representation
            </div>
        </div>
      </div>
    );
  }

  return null;
}
