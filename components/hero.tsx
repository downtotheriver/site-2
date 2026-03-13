"use client"

import { Quote, FileText, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ToolType = "citation" | "reference" | "visualization"

interface HeroProps {
  activeTool: ToolType
  setActiveTool: (tool: ToolType) => void
}

const tools = [
  {
    id: "citation" as const,
    name: "In-Text Citations",
    description: "Generate properly formatted citations",
    icon: Quote,
  },
  {
    id: "reference" as const,
    name: "References",
    description: "Create full reference entries",
    icon: FileText,
  },
  {
    id: "visualization" as const,
    name: "Data Visualization",
    description: "Create charts and graphs",
    icon: BarChart3,
  },
]

export function Hero({ activeTool, setActiveTool }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background pt-16 pb-8 md:pt-24 md:pb-12">
      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Free Academic Tools
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-4 text-balance">
          Academic Research
          <br />
          <span className="text-primary">Made Simple</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
          Generate citations, format references, and visualize your data with our suite of free academic tools designed for students and researchers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {tools.map((tool) => {
            const Icon = tool.icon
            const isActive = activeTool === tool.id
            
            return (
              <Button
                key={tool.id}
                variant={isActive ? "default" : "outline"}
                className={cn(
                  "h-auto py-6 px-6 flex flex-col items-center gap-3 transition-all",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg" 
                    : "hover:border-primary/50 hover:bg-primary/5"
                )}
                onClick={() => setActiveTool(tool.id)}
              >
                <Icon className={cn(
                  "w-6 h-6",
                  isActive ? "text-primary-foreground" : "text-primary"
                )} />
                <div className="text-center">
                  <div className={cn(
                    "font-semibold text-base",
                    isActive ? "text-primary-foreground" : "text-foreground"
                  )}>
                    {tool.name}
                  </div>
                  <div className={cn(
                    "text-xs mt-1",
                    isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}>
                    {tool.description}
                  </div>
                </div>
              </Button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
