"use client"

import { useState, useMemo } from "react"
import { Download, Plus, Trash2, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts"

type ChartType = "bar" | "line" | "pie"

interface DataPoint {
  id: string
  label: string
  value: number
}

const CHART_COLORS = [
  "#4f46e5", // Indigo
  "#0d9488", // Teal
  "#8b5cf6", // Purple
  "#f59e0b", // Amber
  "#ec4899", // Pink
  "#06b6d4", // Cyan
  "#84cc16", // Lime
  "#f97316", // Orange
]

const sampleData: DataPoint[] = [
  { id: "1", label: "Category A", value: 45 },
  { id: "2", label: "Category B", value: 32 },
  { id: "3", label: "Category C", value: 68 },
  { id: "4", label: "Category D", value: 25 },
  { id: "5", label: "Category E", value: 52 },
]

export function DataVisualization() {
  const [chartType, setChartType] = useState<ChartType>("bar")
  const [chartTitle, setChartTitle] = useState("My Research Data")
  const [xAxisLabel, setXAxisLabel] = useState("Categories")
  const [yAxisLabel, setYAxisLabel] = useState("Values")
  const [dataPoints, setDataPoints] = useState<DataPoint[]>(sampleData)

  const addDataPoint = () => {
    const newId = Date.now().toString()
    setDataPoints([...dataPoints, { id: newId, label: `New Item`, value: 0 }])
  }

  const removeDataPoint = (id: string) => {
    if (dataPoints.length > 1) {
      setDataPoints(dataPoints.filter((p) => p.id !== id))
    }
  }

  const updateDataPoint = (id: string, field: "label" | "value", value: string | number) => {
    setDataPoints(
      dataPoints.map((p) =>
        p.id === id ? { ...p, [field]: field === "value" ? Number(value) || 0 : value } : p
      )
    )
  }

  const resetData = () => {
    setDataPoints(sampleData)
    setChartTitle("My Research Data")
    setXAxisLabel("Categories")
    setYAxisLabel("Values")
  }

  const chartData = useMemo(
    () =>
      dataPoints.map((point, index) => ({
        ...point,
        fill: CHART_COLORS[index % CHART_COLORS.length],
      })),
    [dataPoints]
  )

  const chartConfig = useMemo(() => {
    const config: Record<string, { label: string; color: string }> = {}
    dataPoints.forEach((point, index) => {
      config[point.label] = {
        label: point.label,
        color: CHART_COLORS[index % CHART_COLORS.length],
      }
    })
    config.value = {
      label: yAxisLabel,
      color: CHART_COLORS[0],
    }
    return config
  }, [dataPoints, yAxisLabel])

  const downloadChart = () => {
    const svgElement = document.querySelector(".recharts-wrapper svg")
    if (!svgElement) return

    const serializer = new XMLSerializer()
    const svgString = serializer.serializeToString(svgElement)
    const blob = new Blob([svgString], { type: "image/svg+xml" })
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url
    link.download = `${chartTitle.replace(/\s+/g, "-").toLowerCase()}.svg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const renderChart = () => {
    switch (chartType) {
      case "bar":
        return (
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="value" name={yAxisLabel} radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        )

      case "line":
        return (
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="value"
              name={yAxisLabel}
              stroke={CHART_COLORS[0]}
              strokeWidth={2}
              dot={{ fill: CHART_COLORS[0], strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        )

      case "pie":
        return (
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent />} />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              labelLine={{ stroke: "#888", strokeWidth: 1 }}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        )
    }
  }

  return (
    <Card className="border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl text-foreground">Data Visualization Tool</CardTitle>
        <CardDescription>
          Create professional charts and graphs for your research papers
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="data" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="data">Data Entry</TabsTrigger>
            <TabsTrigger value="settings">Chart Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="data" className="space-y-6">
            <div className="flex items-center justify-between">
              <FieldLabel className="text-base font-medium">Data Points</FieldLabel>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={resetData} className="gap-1">
                  <RefreshCw className="w-4 h-4" />
                  Reset
                </Button>
                <Button variant="outline" size="sm" onClick={addDataPoint} className="gap-1">
                  <Plus className="w-4 h-4" />
                  Add Row
                </Button>
              </div>
            </div>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              {dataPoints.map((point, index) => (
                <div key={point.id} className="flex gap-3 items-center">
                  <div
                    className="w-4 h-4 rounded-full shrink-0"
                    style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                  />
                  <FieldGroup className="flex-1 grid gap-3 md:grid-cols-2">
                    <Field>
                      <Input
                        placeholder="Label"
                        value={point.label}
                        onChange={(e) => updateDataPoint(point.id, "label", e.target.value)}
                      />
                    </Field>
                    <Field>
                      <Input
                        type="number"
                        placeholder="Value"
                        value={point.value}
                        onChange={(e) => updateDataPoint(point.id, "value", e.target.value)}
                      />
                    </Field>
                  </FieldGroup>
                  {dataPoints.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeDataPoint(point.id)}
                      className="text-muted-foreground hover:text-destructive shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <FieldGroup className="grid gap-6 md:grid-cols-2">
              <Field>
                <FieldLabel>Chart Type</FieldLabel>
                <Select value={chartType} onValueChange={(v) => setChartType(v as ChartType)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select chart type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bar">Bar Chart</SelectItem>
                    <SelectItem value="line">Line Chart</SelectItem>
                    <SelectItem value="pie">Pie Chart</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>Chart Title</FieldLabel>
                <Input
                  placeholder="Enter chart title"
                  value={chartTitle}
                  onChange={(e) => setChartTitle(e.target.value)}
                />
              </Field>
            </FieldGroup>

            {chartType !== "pie" && (
              <FieldGroup className="grid gap-6 md:grid-cols-2">
                <Field>
                  <FieldLabel>X-Axis Label</FieldLabel>
                  <Input
                    placeholder="Enter X-axis label"
                    value={xAxisLabel}
                    onChange={(e) => setXAxisLabel(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel>Y-Axis Label</FieldLabel>
                  <Input
                    placeholder="Enter Y-axis label"
                    value={yAxisLabel}
                    onChange={(e) => setYAxisLabel(e.target.value)}
                  />
                </Field>
              </FieldGroup>
            )}
          </TabsContent>
        </Tabs>

        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">{chartTitle}</h3>
            <Button variant="outline" size="sm" onClick={downloadChart} className="gap-2">
              <Download className="w-4 h-4" />
              Export SVG
            </Button>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
              {renderChart()}
            </ChartContainer>
          </div>

          {chartType !== "pie" && (
            <div className="text-center text-sm text-muted-foreground">
              <span className="font-medium">{xAxisLabel}</span> vs{" "}
              <span className="font-medium">{yAxisLabel}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
