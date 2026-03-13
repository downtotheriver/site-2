"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { CitationTool } from "@/components/citation-tool"
import { ReferenceTool } from "@/components/reference-tool"
import { DataVisualization } from "@/components/data-visualization"
import { Footer } from "@/components/footer"

type ToolType = "citation" | "reference" | "visualization"

export default function Home() {
  const [activeTool, setActiveTool] = useState<ToolType>("citation")

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero activeTool={activeTool} setActiveTool={setActiveTool} />
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            {activeTool === "citation" && <CitationTool />}
            {activeTool === "reference" && <ReferenceTool />}
            {activeTool === "visualization" && <DataVisualization />}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
