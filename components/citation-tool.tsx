"use client"

import { useState } from "react"
import { Copy, Check, Info } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

type CitationStyle = "apa" | "mla" | "chicago" | "harvard"

interface Author {
  firstName: string
  lastName: string
}

export function CitationTool() {
  const [authors, setAuthors] = useState<Author[]>([{ firstName: "", lastName: "" }])
  const [year, setYear] = useState("")
  const [pageNumber, setPageNumber] = useState("")
  const [style, setStyle] = useState<CitationStyle>("apa")
  const [copied, setCopied] = useState(false)

  const addAuthor = () => {
    setAuthors([...authors, { firstName: "", lastName: "" }])
  }

  const removeAuthor = (index: number) => {
    if (authors.length > 1) {
      setAuthors(authors.filter((_, i) => i !== index))
    }
  }

  const updateAuthor = (index: number, field: keyof Author, value: string) => {
    const newAuthors = [...authors]
    newAuthors[index][field] = value
    setAuthors(newAuthors)
  }

  const generateCitation = (): string => {
    const validAuthors = authors.filter(a => a.lastName.trim())
    
    if (validAuthors.length === 0 || !year) {
      return "Enter author and year information to generate a citation"
    }

    const formatAuthors = () => {
      if (validAuthors.length === 1) {
        return validAuthors[0].lastName
      } else if (validAuthors.length === 2) {
        if (style === "apa" || style === "harvard") {
          return `${validAuthors[0].lastName} & ${validAuthors[1].lastName}`
        } else if (style === "mla") {
          return `${validAuthors[0].lastName} and ${validAuthors[1].lastName}`
        } else {
          return `${validAuthors[0].lastName} and ${validAuthors[1].lastName}`
        }
      } else {
        return `${validAuthors[0].lastName} et al.`
      }
    }

    const authorStr = formatAuthors()
    const pageStr = pageNumber ? `, p. ${pageNumber}` : ""

    switch (style) {
      case "apa":
        return `(${authorStr}, ${year}${pageStr})`
      case "mla":
        return pageNumber 
          ? `(${authorStr} ${pageNumber})` 
          : `(${authorStr})`
      case "chicago":
        return `(${authorStr} ${year}${pageStr})`
      case "harvard":
        return `(${authorStr}, ${year}${pageStr})`
      default:
        return `(${authorStr}, ${year})`
    }
  }

  const copyToClipboard = async () => {
    const citation = generateCitation()
    await navigator.clipboard.writeText(citation)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const citation = generateCitation()

  return (
    <Card className="border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl text-foreground">In-Text Citation Generator</CardTitle>
        <CardDescription>
          Create properly formatted in-text citations for your academic papers
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="basic">Basic Citation</TabsTrigger>
            <TabsTrigger value="advanced">Direct Quote</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-6">
            <FieldGroup className="grid gap-6 md:grid-cols-2">
              <Field>
                <FieldLabel>Citation Style</FieldLabel>
                <Select value={style} onValueChange={(v) => setStyle(v as CitationStyle)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="apa">APA 7th Edition</SelectItem>
                    <SelectItem value="mla">MLA 9th Edition</SelectItem>
                    <SelectItem value="chicago">Chicago 17th</SelectItem>
                    <SelectItem value="harvard">Harvard</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>Publication Year</FieldLabel>
                <Input
                  type="text"
                  placeholder="e.g., 2024"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  maxLength={4}
                />
              </Field>
            </FieldGroup>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-foreground">Authors</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addAuthor}
                >
                  Add Author
                </Button>
              </div>
              
              {authors.map((author, index) => (
                <div key={index} className="flex gap-3 items-end">
                  <FieldGroup className="flex-1 grid gap-4 md:grid-cols-2">
                    <Field>
                      <FieldLabel>First Name</FieldLabel>
                      <Input
                        placeholder="John"
                        value={author.firstName}
                        onChange={(e) => updateAuthor(index, "firstName", e.target.value)}
                      />
                    </Field>
                    <Field>
                      <FieldLabel>Last Name</FieldLabel>
                      <Input
                        placeholder="Smith"
                        value={author.lastName}
                        onChange={(e) => updateAuthor(index, "lastName", e.target.value)}
                      />
                    </Field>
                  </FieldGroup>
                  {authors.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAuthor(index)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-6">
            <FieldGroup className="grid gap-6 md:grid-cols-2">
              <Field>
                <FieldLabel>Citation Style</FieldLabel>
                <Select value={style} onValueChange={(v) => setStyle(v as CitationStyle)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="apa">APA 7th Edition</SelectItem>
                    <SelectItem value="mla">MLA 9th Edition</SelectItem>
                    <SelectItem value="chicago">Chicago 17th</SelectItem>
                    <SelectItem value="harvard">Harvard</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>Publication Year</FieldLabel>
                <Input
                  type="text"
                  placeholder="e.g., 2024"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  maxLength={4}
                />
              </Field>
            </FieldGroup>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-foreground">Authors</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addAuthor}
                >
                  Add Author
                </Button>
              </div>
              
              {authors.map((author, index) => (
                <div key={index} className="flex gap-3 items-end">
                  <FieldGroup className="flex-1 grid gap-4 md:grid-cols-2">
                    <Field>
                      <FieldLabel>First Name</FieldLabel>
                      <Input
                        placeholder="John"
                        value={author.firstName}
                        onChange={(e) => updateAuthor(index, "firstName", e.target.value)}
                      />
                    </Field>
                    <Field>
                      <FieldLabel>Last Name</FieldLabel>
                      <Input
                        placeholder="Smith"
                        value={author.lastName}
                        onChange={(e) => updateAuthor(index, "lastName", e.target.value)}
                      />
                    </Field>
                  </FieldGroup>
                  {authors.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAuthor(index)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <Field>
              <div className="flex items-center gap-2">
                <FieldLabel>Page Number</FieldLabel>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="w-4 h-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Required for direct quotes</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Input
                type="text"
                placeholder="e.g., 42"
                value={pageNumber}
                onChange={(e) => setPageNumber(e.target.value)}
              />
            </Field>
          </TabsContent>
        </Tabs>

        <div className="mt-8 p-6 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">Generated Citation</span>
            <Button
              variant="outline"
              size="sm"
              onClick={copyToClipboard}
              className="gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </Button>
          </div>
          <div className="text-lg font-mono text-foreground">
            {citation}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
