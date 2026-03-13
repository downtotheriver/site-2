"use client"

import { useState } from "react"
import { Copy, Check, Plus, Trash2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type SourceType = "book" | "journal" | "website"
type CitationStyle = "apa" | "mla" | "chicago" | "harvard"

interface Author {
  firstName: string
  lastName: string
}

interface BookData {
  authors: Author[]
  year: string
  title: string
  publisher: string
  location: string
  edition: string
}

interface JournalData {
  authors: Author[]
  year: string
  articleTitle: string
  journalName: string
  volume: string
  issue: string
  pages: string
  doi: string
}

interface WebsiteData {
  authors: Author[]
  year: string
  pageTitle: string
  siteName: string
  url: string
  accessDate: string
}

export function ReferenceTool() {
  const [sourceType, setSourceType] = useState<SourceType>("book")
  const [style, setStyle] = useState<CitationStyle>("apa")
  const [copied, setCopied] = useState(false)

  const [bookData, setBookData] = useState<BookData>({
    authors: [{ firstName: "", lastName: "" }],
    year: "",
    title: "",
    publisher: "",
    location: "",
    edition: "",
  })

  const [journalData, setJournalData] = useState<JournalData>({
    authors: [{ firstName: "", lastName: "" }],
    year: "",
    articleTitle: "",
    journalName: "",
    volume: "",
    issue: "",
    pages: "",
    doi: "",
  })

  const [websiteData, setWebsiteData] = useState<WebsiteData>({
    authors: [{ firstName: "", lastName: "" }],
    year: "",
    pageTitle: "",
    siteName: "",
    url: "",
    accessDate: "",
  })

  const addAuthor = (type: SourceType) => {
    if (type === "book") {
      setBookData({ ...bookData, authors: [...bookData.authors, { firstName: "", lastName: "" }] })
    } else if (type === "journal") {
      setJournalData({ ...journalData, authors: [...journalData.authors, { firstName: "", lastName: "" }] })
    } else {
      setWebsiteData({ ...websiteData, authors: [...websiteData.authors, { firstName: "", lastName: "" }] })
    }
  }

  const removeAuthor = (type: SourceType, index: number) => {
    if (type === "book" && bookData.authors.length > 1) {
      setBookData({ ...bookData, authors: bookData.authors.filter((_, i) => i !== index) })
    } else if (type === "journal" && journalData.authors.length > 1) {
      setJournalData({ ...journalData, authors: journalData.authors.filter((_, i) => i !== index) })
    } else if (type === "website" && websiteData.authors.length > 1) {
      setWebsiteData({ ...websiteData, authors: websiteData.authors.filter((_, i) => i !== index) })
    }
  }

  const formatAuthorsAPA = (authors: Author[]): string => {
    const validAuthors = authors.filter(a => a.lastName.trim())
    if (validAuthors.length === 0) return ""
    
    return validAuthors.map((author, index) => {
      const initial = author.firstName ? `${author.firstName.charAt(0).toUpperCase()}.` : ""
      if (index === validAuthors.length - 1 && validAuthors.length > 1) {
        return `& ${author.lastName}, ${initial}`
      }
      return `${author.lastName}, ${initial}`
    }).join(validAuthors.length > 2 ? ", " : " ")
  }

  const formatAuthorsMLA = (authors: Author[]): string => {
    const validAuthors = authors.filter(a => a.lastName.trim())
    if (validAuthors.length === 0) return ""
    
    if (validAuthors.length === 1) {
      return `${validAuthors[0].lastName}, ${validAuthors[0].firstName}`
    } else if (validAuthors.length === 2) {
      return `${validAuthors[0].lastName}, ${validAuthors[0].firstName}, and ${validAuthors[1].firstName} ${validAuthors[1].lastName}`
    } else {
      return `${validAuthors[0].lastName}, ${validAuthors[0].firstName}, et al`
    }
  }

  const generateBookReference = (): string => {
    const { authors, year, title, publisher, location, edition } = bookData
    const validAuthors = authors.filter(a => a.lastName.trim())
    
    if (validAuthors.length === 0 || !title) {
      return "Enter book details to generate a reference"
    }

    switch (style) {
      case "apa":
        const apaAuthors = formatAuthorsAPA(authors)
        const editionStr = edition ? ` (${edition} ed.)` : ""
        return `${apaAuthors} (${year}). ${title}${editionStr}. ${publisher}.`
      
      case "mla":
        const mlaAuthors = formatAuthorsMLA(authors)
        const mlaEdition = edition ? `, ${edition} ed.` : ""
        return `${mlaAuthors}. ${title}${mlaEdition}, ${publisher}, ${year}.`
      
      case "chicago":
        const chicagoAuthors = formatAuthorsMLA(authors)
        const chicagoLocation = location ? `${location}: ` : ""
        return `${chicagoAuthors}. ${title}. ${chicagoLocation}${publisher}, ${year}.`
      
      case "harvard":
        const harvardAuthors = formatAuthorsAPA(authors)
        const harvardEdition = edition ? `, ${edition} edn` : ""
        return `${harvardAuthors} (${year}) ${title}${harvardEdition}. ${location}: ${publisher}.`
      
      default:
        return ""
    }
  }

  const generateJournalReference = (): string => {
    const { authors, year, articleTitle, journalName, volume, issue, pages, doi } = journalData
    const validAuthors = authors.filter(a => a.lastName.trim())
    
    if (validAuthors.length === 0 || !articleTitle) {
      return "Enter journal article details to generate a reference"
    }

    switch (style) {
      case "apa":
        const apaAuthors = formatAuthorsAPA(authors)
        const apaIssue = issue ? `(${issue})` : ""
        const apaDoi = doi ? ` https://doi.org/${doi}` : ""
        return `${apaAuthors} (${year}). ${articleTitle}. ${journalName}, ${volume}${apaIssue}, ${pages}.${apaDoi}`
      
      case "mla":
        const mlaAuthors = formatAuthorsMLA(authors)
        return `${mlaAuthors}. "${articleTitle}." ${journalName}, vol. ${volume}, no. ${issue}, ${year}, pp. ${pages}.`
      
      case "chicago":
        const chicagoAuthors = formatAuthorsMLA(authors)
        return `${chicagoAuthors}. "${articleTitle}." ${journalName} ${volume}, no. ${issue} (${year}): ${pages}.`
      
      case "harvard":
        const harvardAuthors = formatAuthorsAPA(authors)
        return `${harvardAuthors} (${year}) '${articleTitle}', ${journalName}, ${volume}(${issue}), pp. ${pages}.`
      
      default:
        return ""
    }
  }

  const generateWebsiteReference = (): string => {
    const { authors, year, pageTitle, siteName, url, accessDate } = websiteData
    const validAuthors = authors.filter(a => a.lastName.trim())
    
    if (!pageTitle || !url) {
      return "Enter website details to generate a reference"
    }

    const authorStr = validAuthors.length > 0 ? formatAuthorsAPA(authors) : siteName

    switch (style) {
      case "apa":
        return `${authorStr}. (${year || "n.d."}). ${pageTitle}. ${siteName}. ${url}`
      
      case "mla":
        const mlaAuthor = validAuthors.length > 0 ? formatAuthorsMLA(authors) : siteName
        return `${mlaAuthor}. "${pageTitle}." ${siteName}, ${year || "n.d."}. ${url}. Accessed ${accessDate || "N/A"}.`
      
      case "chicago":
        const chicagoAuthor = validAuthors.length > 0 ? formatAuthorsMLA(authors) : siteName
        return `${chicagoAuthor}. "${pageTitle}." ${siteName}. Accessed ${accessDate || "N/A"}. ${url}.`
      
      case "harvard":
        return `${authorStr} (${year || "n.d."}) ${pageTitle}. Available at: ${url} (Accessed: ${accessDate || "N/A"}).`
      
      default:
        return ""
    }
  }

  const generateReference = (): string => {
    switch (sourceType) {
      case "book":
        return generateBookReference()
      case "journal":
        return generateJournalReference()
      case "website":
        return generateWebsiteReference()
      default:
        return ""
    }
  }

  const copyToClipboard = async () => {
    const reference = generateReference()
    await navigator.clipboard.writeText(reference)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const reference = generateReference()

  const renderAuthorFields = (authors: Author[], type: SourceType) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <FieldLabel>Authors</FieldLabel>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addAuthor(type)}
          className="gap-1"
        >
          <Plus className="w-4 h-4" />
          Add Author
        </Button>
      </div>
      {authors.map((author, index) => (
        <div key={index} className="flex gap-3 items-end">
          <FieldGroup className="flex-1 grid gap-3 md:grid-cols-2">
            <Field>
              <FieldLabel className="text-xs">First Name</FieldLabel>
              <Input
                placeholder="John"
                value={author.firstName}
                onChange={(e) => {
                  const newAuthors = [...authors]
                  newAuthors[index].firstName = e.target.value
                  if (type === "book") setBookData({ ...bookData, authors: newAuthors })
                  else if (type === "journal") setJournalData({ ...journalData, authors: newAuthors })
                  else setWebsiteData({ ...websiteData, authors: newAuthors })
                }}
              />
            </Field>
            <Field>
              <FieldLabel className="text-xs">Last Name</FieldLabel>
              <Input
                placeholder="Smith"
                value={author.lastName}
                onChange={(e) => {
                  const newAuthors = [...authors]
                  newAuthors[index].lastName = e.target.value
                  if (type === "book") setBookData({ ...bookData, authors: newAuthors })
                  else if (type === "journal") setJournalData({ ...journalData, authors: newAuthors })
                  else setWebsiteData({ ...websiteData, authors: newAuthors })
                }}
              />
            </Field>
          </FieldGroup>
          {authors.length > 1 && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => removeAuthor(type, index)}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      ))}
    </div>
  )

  return (
    <Card className="border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl text-foreground">Reference Generator</CardTitle>
        <CardDescription>
          Create properly formatted reference entries for your bibliography
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup className="grid gap-6 md:grid-cols-2 mb-6">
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
            <FieldLabel>Source Type</FieldLabel>
            <Select value={sourceType} onValueChange={(v) => setSourceType(v as SourceType)}>
              <SelectTrigger>
                <SelectValue placeholder="Select source type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="book">Book</SelectItem>
                <SelectItem value="journal">Journal Article</SelectItem>
                <SelectItem value="website">Website</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>

        <Tabs value={sourceType} className="w-full">
          <TabsList className="hidden">
            <TabsTrigger value="book">Book</TabsTrigger>
            <TabsTrigger value="journal">Journal</TabsTrigger>
            <TabsTrigger value="website">Website</TabsTrigger>
          </TabsList>

          <TabsContent value="book" className="space-y-6 mt-0">
            {renderAuthorFields(bookData.authors, "book")}
            
            <FieldGroup className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel>Publication Year</FieldLabel>
                <Input
                  placeholder="e.g., 2024"
                  value={bookData.year}
                  onChange={(e) => setBookData({ ...bookData, year: e.target.value })}
                  maxLength={4}
                />
              </Field>
              <Field>
                <FieldLabel>Edition (optional)</FieldLabel>
                <Input
                  placeholder="e.g., 3rd"
                  value={bookData.edition}
                  onChange={(e) => setBookData({ ...bookData, edition: e.target.value })}
                />
              </Field>
            </FieldGroup>

            <Field>
              <FieldLabel>Book Title</FieldLabel>
              <Input
                placeholder="e.g., Research Methods in Psychology"
                value={bookData.title}
                onChange={(e) => setBookData({ ...bookData, title: e.target.value })}
              />
            </Field>

            <FieldGroup className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel>Publisher</FieldLabel>
                <Input
                  placeholder="e.g., Oxford University Press"
                  value={bookData.publisher}
                  onChange={(e) => setBookData({ ...bookData, publisher: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel>Location (optional)</FieldLabel>
                <Input
                  placeholder="e.g., New York"
                  value={bookData.location}
                  onChange={(e) => setBookData({ ...bookData, location: e.target.value })}
                />
              </Field>
            </FieldGroup>
          </TabsContent>

          <TabsContent value="journal" className="space-y-6 mt-0">
            {renderAuthorFields(journalData.authors, "journal")}

            <Field>
              <FieldLabel>Article Title</FieldLabel>
              <Input
                placeholder="e.g., The impact of climate change on biodiversity"
                value={journalData.articleTitle}
                onChange={(e) => setJournalData({ ...journalData, articleTitle: e.target.value })}
              />
            </Field>

            <FieldGroup className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel>Journal Name</FieldLabel>
                <Input
                  placeholder="e.g., Nature Climate Change"
                  value={journalData.journalName}
                  onChange={(e) => setJournalData({ ...journalData, journalName: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel>Publication Year</FieldLabel>
                <Input
                  placeholder="e.g., 2024"
                  value={journalData.year}
                  onChange={(e) => setJournalData({ ...journalData, year: e.target.value })}
                  maxLength={4}
                />
              </Field>
            </FieldGroup>

            <FieldGroup className="grid gap-4 md:grid-cols-3">
              <Field>
                <FieldLabel>Volume</FieldLabel>
                <Input
                  placeholder="e.g., 12"
                  value={journalData.volume}
                  onChange={(e) => setJournalData({ ...journalData, volume: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel>Issue</FieldLabel>
                <Input
                  placeholder="e.g., 3"
                  value={journalData.issue}
                  onChange={(e) => setJournalData({ ...journalData, issue: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel>Pages</FieldLabel>
                <Input
                  placeholder="e.g., 45-67"
                  value={journalData.pages}
                  onChange={(e) => setJournalData({ ...journalData, pages: e.target.value })}
                />
              </Field>
            </FieldGroup>

            <Field>
              <FieldLabel>DOI (optional)</FieldLabel>
              <Input
                placeholder="e.g., 10.1000/xyz123"
                value={journalData.doi}
                onChange={(e) => setJournalData({ ...journalData, doi: e.target.value })}
              />
            </Field>
          </TabsContent>

          <TabsContent value="website" className="space-y-6 mt-0">
            {renderAuthorFields(websiteData.authors, "website")}

            <Field>
              <FieldLabel>Page Title</FieldLabel>
              <Input
                placeholder="e.g., Understanding Machine Learning"
                value={websiteData.pageTitle}
                onChange={(e) => setWebsiteData({ ...websiteData, pageTitle: e.target.value })}
              />
            </Field>

            <FieldGroup className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel>Website Name</FieldLabel>
                <Input
                  placeholder="e.g., MIT Technology Review"
                  value={websiteData.siteName}
                  onChange={(e) => setWebsiteData({ ...websiteData, siteName: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel>Publication Year</FieldLabel>
                <Input
                  placeholder="e.g., 2024"
                  value={websiteData.year}
                  onChange={(e) => setWebsiteData({ ...websiteData, year: e.target.value })}
                  maxLength={4}
                />
              </Field>
            </FieldGroup>

            <Field>
              <FieldLabel>URL</FieldLabel>
              <Input
                placeholder="e.g., https://example.com/article"
                value={websiteData.url}
                onChange={(e) => setWebsiteData({ ...websiteData, url: e.target.value })}
              />
            </Field>

            <Field>
              <FieldLabel>Access Date</FieldLabel>
              <Input
                type="date"
                value={websiteData.accessDate}
                onChange={(e) => setWebsiteData({ ...websiteData, accessDate: e.target.value })}
              />
            </Field>
          </TabsContent>
        </Tabs>

        <div className="mt-8 p-6 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">Generated Reference</span>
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
          <div className="text-base leading-relaxed text-foreground font-serif">
            {reference}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
