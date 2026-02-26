'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  RiMegaphoneLine,
  RiDashboardLine,
  RiHistoryLine,
  RiSendPlaneFill,
  RiInstagramLine,
  RiTwitterXLine,
  RiLinkedinBoxLine,
  RiFacebookCircleLine,
  RiFileCopyLine,
  RiHashtag,
  RiDownloadLine,
  RiRefreshLine,
  RiLoader4Line,
  RiSearchLine,
  RiImageLine,
  RiCheckLine,
  RiAlertLine,
  RiSparklingLine,
  RiLightbulbLine,
  RiTimeLine,
  RiBarChartLine,
  RiPaletteLine,
  RiCloseLine,
  RiFileTextLine,
  RiArrowRightLine,
  RiEyeLine,
  RiTrophyLine,
  RiRobot2Line,
  RiQuillPenLine,
  RiLineChartLine,
  RiBrushLine
} from 'react-icons/ri'

// ==================== CONSTANTS ====================

const CONTENT_MANAGER_ID = '699fe33f6a8736cf5c8827e4'
const GRAPHIC_DESIGNER_ID = '699fe33f7860e4fd3db1a8d1'
const COPYWRITER_ID = '699fe3227860e4fd3db1a8cd'
const SEO_ANALYST_ID = '699fe3223b7d3bd4ac508cd3'

const THEME_VARS = {
  '--background': '30 40% 98%',
  '--foreground': '20 40% 10%',
  '--card': '30 40% 96%',
  '--card-foreground': '20 40% 10%',
  '--popover': '30 40% 94%',
  '--popover-foreground': '20 40% 10%',
  '--primary': '24 95% 53%',
  '--primary-foreground': '30 40% 98%',
  '--secondary': '30 35% 92%',
  '--secondary-foreground': '20 40% 15%',
  '--accent': '12 80% 50%',
  '--accent-foreground': '30 40% 98%',
  '--destructive': '0 84% 60%',
  '--destructive-foreground': '0 0% 98%',
  '--muted': '30 30% 90%',
  '--muted-foreground': '20 25% 45%',
  '--border': '30 35% 88%',
  '--input': '30 30% 80%',
  '--ring': '24 95% 53%',
  '--radius': '0.875rem',
} as React.CSSProperties

// ==================== INTERFACES ====================

interface PostVariation {
  variation_number: number
  post_text: string
  character_count: number
  hook_description: string
}

interface Keyword {
  keyword: string
  relevance_score: number
  search_volume_estimate: string
}

interface ContentCampaignManagerResponse {
  post_variations: PostVariation[]
  platform: string
  tone: string
  tips: string[]
  keywords: Keyword[]
  hashtags: string[]
  optimization_score: number
  optimization_tips: string[]
  best_posting_times: string[]
  trending_related_topics: string[]
  competitor_insights: string
}

interface GraphicDesignerResponse {
  design_description: string
  color_palette: string[]
  typography_notes: string
  dimensions: string
  design_rationale: string
}

interface CampaignHistoryItem {
  id: string
  topic: string
  platform: string
  tone: string
  contentResult: ContentCampaignManagerResponse | null
  graphicResult: GraphicDesignerResponse | null
  graphicUrl: string | null
  createdAt: string
  selectedVariation: number
}

// ==================== SAMPLE DATA ====================

const SAMPLE_CONTENT: ContentCampaignManagerResponse = {
  post_variations: [
    {
      variation_number: 1,
      post_text: "Introducing our revolutionary summer collection -- designed for the bold, built for the future. Every piece tells a story of innovation meets style. Are you ready to redefine your wardrobe? Link in bio. #SummerLaunch #FashionForward",
      character_count: 218,
      hook_description: "Creates intrigue with 'revolutionary' and challenges the reader with a direct question"
    },
    {
      variation_number: 2,
      post_text: "Summer just got an upgrade. Our new collection drops tomorrow and trust us -- you have never seen anything like this. Premium materials. Sustainable production. Unmatched style. Set your alarms. #NewCollection #SummerStyle",
      character_count: 225,
      hook_description: "Builds urgency with countdown language and exclusivity"
    },
    {
      variation_number: 3,
      post_text: "What happens when cutting-edge design meets sustainable fashion? Our Summer 2025 collection. 12 new pieces. Zero compromise on quality or planet. Pre-order now and be among the first to wear the future. #SustainableFashion",
      character_count: 232,
      hook_description: "Leads with a thought-provoking question and positions brand values"
    }
  ],
  platform: "Instagram",
  tone: "Professional",
  tips: [
    "Use high-quality carousel images to showcase multiple products",
    "Post during peak engagement hours (11 AM - 1 PM EST)",
    "Include a clear call-to-action in the first line",
    "Use Instagram Shopping tags for direct product links",
    "Engage with comments within the first hour of posting"
  ],
  keywords: [
    { keyword: "summer collection", relevance_score: 95, search_volume_estimate: "High (50K+ monthly)" },
    { keyword: "sustainable fashion", relevance_score: 88, search_volume_estimate: "High (40K+ monthly)" },
    { keyword: "new arrivals", relevance_score: 82, search_volume_estimate: "Medium (20K+ monthly)" },
    { keyword: "fashion launch 2025", relevance_score: 76, search_volume_estimate: "Medium (15K+ monthly)" },
    { keyword: "premium streetwear", relevance_score: 71, search_volume_estimate: "Low (8K+ monthly)" }
  ],
  hashtags: ["#SummerCollection", "#SustainableFashion", "#NewArrivals", "#FashionLaunch", "#StyleInspo", "#OOTD", "#FashionForward", "#SummerStyle"],
  optimization_score: 82,
  optimization_tips: [
    "Add alt text to images for improved accessibility and discoverability",
    "Use location tags to boost local reach by up to 79%",
    "Include 3-5 highly relevant hashtags rather than maxing out at 30",
    "Schedule posts when your audience is most active (check Insights)",
    "Cross-promote on Stories with a swipe-up or link sticker"
  ],
  best_posting_times: [
    "Tuesday 11:00 AM EST",
    "Wednesday 12:00 PM EST",
    "Thursday 2:00 PM EST",
    "Saturday 10:00 AM EST"
  ],
  trending_related_topics: [
    "Capsule wardrobes",
    "Eco-friendly materials",
    "Gender-neutral fashion",
    "Summer festival outfits",
    "Minimalist style"
  ],
  competitor_insights: "Major competitors like Everlane and Reformation are focusing heavily on transparency and sustainability storytelling. Their top-performing posts feature behind-the-scenes content and founder stories. Consider incorporating production process content and team spotlights to build authenticity and trust with your audience."
}

const SAMPLE_GRAPHIC: GraphicDesignerResponse = {
  design_description: "A vibrant, warm-toned social media graphic featuring a gradient background transitioning from coral to amber. The layout includes bold sans-serif typography with the collection name, complemented by lifestyle photography placeholders and geometric accent shapes.",
  color_palette: ["#FF6B35", "#F7C59F", "#EFEFD0", "#004E89", "#1A1423"],
  typography_notes: "Primary: Montserrat Bold for headlines. Secondary: Inter Regular for body text. Contrast ratio meets WCAG AA standards.",
  dimensions: "1080x1080px (Instagram Square)",
  design_rationale: "The warm gradient palette evokes summer energy while maintaining a premium, professional feel. Geometric accents add visual interest without cluttering the composition. The typography hierarchy ensures the collection name is the primary focal point."
}

// ==================== HELPERS ====================

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return <h4 key={i} className="font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## '))
          return <h3 key={i} className="font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# '))
          return <h2 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* '))
          return <li key={i} className="ml-4 list-disc text-sm">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line))
          return <li key={i} className="ml-4 list-decimal text-sm">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part
  )
}

function getPlatformIcon(platform: string) {
  switch (platform?.toLowerCase()) {
    case 'instagram': return <RiInstagramLine className="w-4 h-4" />
    case 'twitter/x': case 'twitter': return <RiTwitterXLine className="w-4 h-4" />
    case 'linkedin': return <RiLinkedinBoxLine className="w-4 h-4" />
    case 'facebook': return <RiFacebookCircleLine className="w-4 h-4" />
    default: return <RiMegaphoneLine className="w-4 h-4" />
  }
}

function getScoreColor(score: number): string {
  if (score >= 70) return 'text-green-600'
  if (score >= 40) return 'text-yellow-600'
  return 'text-red-500'
}

function getScoreBg(score: number): string {
  if (score >= 70) return 'bg-green-100 border-green-300'
  if (score >= 40) return 'bg-yellow-100 border-yellow-300'
  return 'bg-red-100 border-red-300'
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36)
}

// ==================== ERROR BOUNDARY ====================

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button onClick={() => this.setState({ hasError: false, error: '' })} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// ==================== SUB COMPONENTS ====================

function SidebarNav({ activeView, setActiveView }: { activeView: string; setActiveView: (v: string) => void }) {
  return (
    <div className="w-[260px] min-h-screen bg-card/80 backdrop-blur-xl border-r border-border flex flex-col fixed left-0 top-0 z-30">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <RiMegaphoneLine className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-sans font-semibold text-base text-foreground tracking-tight">Marketing Team Hub</h1>
            <p className="text-xs text-muted-foreground">AI-Powered Content Studio</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        <button
          onClick={() => setActiveView('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${activeView === 'dashboard' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
        >
          <RiDashboardLine className="w-5 h-5" />
          Dashboard
        </button>
        <button
          onClick={() => setActiveView('history')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${activeView === 'history' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
        >
          <RiHistoryLine className="w-5 h-5" />
          History
        </button>
      </nav>
      <div className="p-4 border-t border-border">
        <AgentStatusPanel activeAgentId={null} />
      </div>
    </div>
  )
}

function AgentStatusPanel({ activeAgentId }: { activeAgentId: string | null }) {
  const agents = [
    { id: CONTENT_MANAGER_ID, name: 'Campaign Manager', icon: <RiRobot2Line className="w-3.5 h-3.5" />, role: 'Manager' },
    { id: COPYWRITER_ID, name: 'Copywriter', icon: <RiQuillPenLine className="w-3.5 h-3.5" />, role: 'Sub-agent' },
    { id: SEO_ANALYST_ID, name: 'SEO Analyst', icon: <RiLineChartLine className="w-3.5 h-3.5" />, role: 'Sub-agent' },
    { id: GRAPHIC_DESIGNER_ID, name: 'Graphic Designer', icon: <RiBrushLine className="w-3.5 h-3.5" />, role: 'Independent' },
  ]

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">Agents</p>
      {agents.map((agent) => (
        <div key={agent.id} className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs">
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${activeAgentId === agent.id ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground/30'}`} />
          <span className="text-foreground/80 flex items-center gap-1.5">
            {agent.icon}
            {agent.name}
          </span>
        </div>
      ))}
    </div>
  )
}

function ContentBriefForm({
  formData,
  setFormData,
  onGenerate,
  isLoading,
}: {
  formData: { topic: string; platform: string; tone: string; audience: string }
  setFormData: React.Dispatch<React.SetStateAction<{ topic: string; platform: string; tone: string; audience: string }>>
  onGenerate: () => void
  isLoading: boolean
}) {
  return (
    <Card className="bg-card/75 backdrop-blur-2xl border border-white/18 shadow-xl">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-sans font-semibold">
          <RiFileTextLine className="w-5 h-5 text-primary" />
          Content Brief
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">Define your campaign parameters and let the AI team handle the rest.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="topic" className="text-sm font-medium">Topic *</Label>
          <Input
            id="topic"
            placeholder="e.g., Summer product launch, New feature announcement"
            value={formData.topic}
            onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
            className="bg-background/50 border-border"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Platform *</Label>
            <Select value={formData.platform} onValueChange={(v) => setFormData(prev => ({ ...prev, platform: v }))}>
              <SelectTrigger className="bg-background/50 border-border">
                <SelectValue placeholder="Select platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Instagram"><span className="flex items-center gap-2"><RiInstagramLine className="w-4 h-4" /> Instagram</span></SelectItem>
                <SelectItem value="Twitter/X"><span className="flex items-center gap-2"><RiTwitterXLine className="w-4 h-4" /> Twitter/X</span></SelectItem>
                <SelectItem value="LinkedIn"><span className="flex items-center gap-2"><RiLinkedinBoxLine className="w-4 h-4" /> LinkedIn</span></SelectItem>
                <SelectItem value="Facebook"><span className="flex items-center gap-2"><RiFacebookCircleLine className="w-4 h-4" /> Facebook</span></SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium">Tone *</Label>
            <Select value={formData.tone} onValueChange={(v) => setFormData(prev => ({ ...prev, tone: v }))}>
              <SelectTrigger className="bg-background/50 border-border">
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Professional">Professional</SelectItem>
                <SelectItem value="Casual">Casual</SelectItem>
                <SelectItem value="Witty">Witty</SelectItem>
                <SelectItem value="Inspiring">Inspiring</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="audience" className="text-sm font-medium">Audience / Context <span className="text-muted-foreground">(optional)</span></Label>
          <Textarea
            id="audience"
            placeholder="Describe your target audience and any additional context..."
            value={formData.audience}
            onChange={(e) => setFormData(prev => ({ ...prev, audience: e.target.value }))}
            rows={3}
            className="bg-background/50 border-border resize-none"
          />
        </div>
        <Button
          onClick={onGenerate}
          disabled={isLoading || !formData.topic || !formData.platform || !formData.tone}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30"
          size="lg"
        >
          {isLoading ? (
            <span className="flex items-center gap-2"><RiLoader4Line className="w-5 h-5 animate-spin" /> Crafting your content...</span>
          ) : (
            <span className="flex items-center gap-2"><RiSendPlaneFill className="w-5 h-5" /> Generate Content</span>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}

function PostVariationsPanel({
  variations,
  selectedVariation,
  setSelectedVariation,
  editedTexts,
  setEditedTexts,
}: {
  variations: PostVariation[]
  selectedVariation: number
  setSelectedVariation: (v: number) => void
  editedTexts: Record<number, string>
  setEditedTexts: React.Dispatch<React.SetStateAction<Record<number, string>>>
}) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(idx)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch {
      // fallback
    }
  }

  const safeVariations = Array.isArray(variations) ? variations : []

  return (
    <Card className="bg-card/75 backdrop-blur-2xl border border-white/18 shadow-xl">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-sans font-semibold">
          <RiQuillPenLine className="w-5 h-5 text-primary" />
          Post Variations
        </CardTitle>
        <CardDescription>Select and refine your preferred post variation.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {safeVariations.map((v, idx) => {
          const currentText = editedTexts[v?.variation_number ?? idx] ?? v?.post_text ?? ''
          const isSelected = selectedVariation === (v?.variation_number ?? idx)
          return (
            <div
              key={idx}
              className={`rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer ${isSelected ? 'border-primary bg-primary/5 shadow-md' : 'border-border hover:border-primary/30'}`}
              onClick={() => setSelectedVariation(v?.variation_number ?? idx)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge variant={isSelected ? 'default' : 'secondary'} className="text-xs">
                    Variation {v?.variation_number ?? idx + 1}
                  </Badge>
                  {isSelected && (
                    <Badge variant="outline" className="text-xs text-primary border-primary/40">
                      <RiCheckLine className="w-3 h-3 mr-1" /> Selected
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">{currentText.length} chars</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => { e.stopPropagation(); handleCopy(currentText, idx) }}
                    className="h-8 w-8 p-0"
                  >
                    {copiedIndex === idx ? <RiCheckLine className="w-4 h-4 text-green-500" /> : <RiFileCopyLine className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              <Textarea
                value={currentText}
                onChange={(e) => {
                  e.stopPropagation()
                  setEditedTexts(prev => ({ ...prev, [v?.variation_number ?? idx]: e.target.value }))
                }}
                onClick={(e) => e.stopPropagation()}
                rows={4}
                className="bg-background/40 border-border/50 text-sm resize-none"
              />
              {v?.hook_description && (
                <div className="mt-2 flex items-start gap-2 text-xs text-muted-foreground">
                  <RiLightbulbLine className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-yellow-500" />
                  <span>{v.hook_description}</span>
                </div>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

function SEOAnalysisPanel({ content }: { content: ContentCampaignManagerResponse }) {
  const score = content?.optimization_score ?? 0
  const safeKeywords = Array.isArray(content?.keywords) ? content.keywords : []
  const safeHashtags = Array.isArray(content?.hashtags) ? content.hashtags : []
  const safeTips = Array.isArray(content?.optimization_tips) ? content.optimization_tips : []
  const safeTimes = Array.isArray(content?.best_posting_times) ? content.best_posting_times : []
  const safeTrending = Array.isArray(content?.trending_related_topics) ? content.trending_related_topics : []
  const safePlatformTips = Array.isArray(content?.tips) ? content.tips : []

  return (
    <div className="space-y-4">
      {/* Optimization Score */}
      <Card className="bg-card/75 backdrop-blur-2xl border border-white/18 shadow-xl">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-sans font-semibold">
            <RiBarChartLine className="w-5 h-5 text-primary" />
            SEO Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6 mb-6">
            <div className={`w-20 h-20 rounded-2xl border-2 flex flex-col items-center justify-center ${getScoreBg(score)}`}>
              <span className={`text-2xl font-bold font-mono ${getScoreColor(score)}`}>{score}</span>
              <span className="text-[10px] text-muted-foreground font-medium">/ 100</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground mb-1">Optimization Score</p>
              <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-700 ${score >= 70 ? 'bg-green-500' : score >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${Math.min(score, 100)}%` }} />
              </div>
              <p className="text-xs text-muted-foreground mt-1">{score >= 70 ? 'Great score! Your content is well-optimized.' : score >= 40 ? 'Good start. Consider the tips below to improve.' : 'Needs improvement. Follow the optimization tips.'}</p>
            </div>
          </div>

          {/* Keywords */}
          {safeKeywords.length > 0 && (
            <div className="mb-5">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5"><RiSearchLine className="w-4 h-4 text-primary" /> Keywords</h4>
              <div className="space-y-2">
                {safeKeywords.map((kw, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-background/50 border border-border/50">
                    <span className="text-sm font-medium">{kw?.keyword ?? ''}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs font-mono">{kw?.search_volume_estimate ?? ''}</Badge>
                      <div className={`px-2 py-0.5 rounded text-xs font-semibold ${(kw?.relevance_score ?? 0) >= 80 ? 'bg-green-100 text-green-700' : (kw?.relevance_score ?? 0) >= 60 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>
                        {kw?.relevance_score ?? 0}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hashtags */}
          {safeHashtags.length > 0 && (
            <div className="mb-5">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5"><RiHashtag className="w-4 h-4 text-primary" /> Hashtags</h4>
              <div className="flex flex-wrap gap-2">
                {safeHashtags.map((tag, idx) => (
                  <Badge key={idx} variant="secondary" className="text-sm py-1 px-3 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Optimization Tips */}
          {safeTips.length > 0 && (
            <div className="mb-5">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5"><RiSparklingLine className="w-4 h-4 text-primary" /> Optimization Tips</h4>
              <ul className="space-y-1.5">
                {safeTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <RiArrowRightLine className="w-3.5 h-3.5 mt-0.5 text-primary flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Best Posting Times */}
          {safeTimes.length > 0 && (
            <div className="mb-5">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5"><RiTimeLine className="w-4 h-4 text-primary" /> Best Posting Times</h4>
              <div className="flex flex-wrap gap-2">
                {safeTimes.map((time, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs py-1 px-3">
                    <RiTimeLine className="w-3 h-3 mr-1" />
                    {time}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Trending Topics */}
          {safeTrending.length > 0 && (
            <div className="mb-5">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5"><RiTrophyLine className="w-4 h-4 text-primary" /> Trending Related Topics</h4>
              <div className="flex flex-wrap gap-2">
                {safeTrending.map((topic, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs py-1 px-2.5">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Competitor Insights */}
          {content?.competitor_insights && (
            <div>
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5"><RiEyeLine className="w-4 h-4 text-primary" /> Competitor Insights</h4>
              <div className="p-3 rounded-lg bg-background/50 border border-border/50 text-sm text-muted-foreground leading-relaxed">
                {renderMarkdown(content.competitor_insights)}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Platform Tips */}
      {safePlatformTips.length > 0 && (
        <Card className="bg-card/75 backdrop-blur-2xl border border-white/18 shadow-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-sans font-semibold">
              <RiLightbulbLine className="w-5 h-5 text-yellow-500" />
              Platform Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {safePlatformTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-semibold">{idx + 1}</div>
                  <span className="text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function GraphicPanel({
  graphicResult,
  graphicUrl,
  isLoading,
  onGenerate,
  onRegenerate,
  hasContent,
}: {
  graphicResult: GraphicDesignerResponse | null
  graphicUrl: string | null
  isLoading: boolean
  onGenerate: () => void
  onRegenerate: () => void
  hasContent: boolean
}) {
  const safeColors = Array.isArray(graphicResult?.color_palette) ? graphicResult.color_palette : []

  return (
    <Card className="bg-card/75 backdrop-blur-2xl border border-white/18 shadow-xl">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-sans font-semibold">
          <RiImageLine className="w-5 h-5 text-primary" />
          Graphic Design
        </CardTitle>
        <CardDescription>Generate a branded visual for your social media post.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="w-full h-64 rounded-xl" />
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <RiLoader4Line className="w-4 h-4 animate-spin" />
              Designing your graphic...
            </div>
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ) : graphicUrl || graphicResult ? (
          <div className="space-y-4">
            {graphicUrl && (
              <div className="relative rounded-xl overflow-hidden border border-border bg-muted">
                <img
                  src={graphicUrl}
                  alt="Generated graphic"
                  className="w-full h-auto max-h-96 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
              </div>
            )}
            {graphicResult?.dimensions && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <RiImageLine className="w-3.5 h-3.5" />
                <span>{graphicResult.dimensions}</span>
              </div>
            )}
            {graphicResult?.design_description && (
              <div>
                <h4 className="text-sm font-semibold mb-1">Description</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{graphicResult.design_description}</p>
              </div>
            )}
            {graphicResult?.design_rationale && (
              <div>
                <h4 className="text-sm font-semibold mb-1">Rationale</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{graphicResult.design_rationale}</p>
              </div>
            )}
            {graphicResult?.typography_notes && (
              <div>
                <h4 className="text-sm font-semibold mb-1">Typography</h4>
                <p className="text-sm text-muted-foreground">{graphicResult.typography_notes}</p>
              </div>
            )}
            {safeColors.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5"><RiPaletteLine className="w-4 h-4" /> Color Palette</h4>
                <div className="flex items-center gap-2">
                  {safeColors.map((color, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div className="w-8 h-8 rounded-lg border border-border shadow-sm" style={{ backgroundColor: color }} />
                      <span className="text-[10px] font-mono text-muted-foreground">{color}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-2">
              {graphicUrl && (
                <Button variant="outline" size="sm" asChild>
                  <a href={graphicUrl} target="_blank" rel="noopener noreferrer" download>
                    <RiDownloadLine className="w-4 h-4 mr-1" /> Download
                  </a>
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={onRegenerate}>
                <RiRefreshLine className="w-4 h-4 mr-1" /> Regenerate
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
              <RiImageLine className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">{hasContent ? 'Ready to create a visual for your post.' : 'Generate content first, then create a matching graphic.'}</p>
            <Button onClick={onGenerate} disabled={!hasContent} className="bg-primary/90 hover:bg-primary">
              <RiBrushLine className="w-4 h-4 mr-2" /> Generate Graphic
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function HistoryView({ history, onSelectCampaign }: { history: CampaignHistoryItem[]; onSelectCampaign: (item: CampaignHistoryItem) => void }) {
  const [search, setSearch] = useState('')
  const [platformFilter, setPlatformFilter] = useState('all')

  const filteredHistory = history.filter((item) => {
    const matchesSearch = search === '' || item.topic?.toLowerCase().includes(search.toLowerCase())
    const matchesPlatform = platformFilter === 'all' || item.platform === platformFilter
    return matchesSearch && matchesPlatform
  })

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-6">
          <RiHistoryLine className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No campaigns yet</h3>
        <p className="text-sm text-muted-foreground max-w-md">Generate your first content from the Dashboard to build your campaign history.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search campaigns..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-card/75 backdrop-blur border-border"
          />
        </div>
        <Select value={platformFilter} onValueChange={setPlatformFilter}>
          <SelectTrigger className="w-[160px] bg-card/75 backdrop-blur border-border">
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Platforms</SelectItem>
            <SelectItem value="Instagram">Instagram</SelectItem>
            <SelectItem value="Twitter/X">Twitter/X</SelectItem>
            <SelectItem value="LinkedIn">LinkedIn</SelectItem>
            <SelectItem value="Facebook">Facebook</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredHistory.map((item) => {
          const firstVariation = Array.isArray(item.contentResult?.post_variations) ? item.contentResult?.post_variations?.[0] : null
          return (
            <Card
              key={item.id}
              className="bg-card/75 backdrop-blur-2xl border border-white/18 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer hover:border-primary/30"
              onClick={() => onSelectCampaign(item)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  {item.graphicUrl ? (
                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-border flex-shrink-0 bg-muted">
                      <img src={item.graphicUrl} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-lg border border-border flex-shrink-0 bg-muted flex items-center justify-center">
                      <RiFileTextLine className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold truncate">{item.topic}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{firstVariation?.post_text ?? 'No content generated'}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-[10px] py-0.5 flex items-center gap-1">
                        {getPlatformIcon(item.platform)}
                        {item.platform}
                      </Badge>
                      <Badge variant="secondary" className="text-[10px] py-0.5">{item.tone}</Badge>
                      <span className="text-[10px] text-muted-foreground ml-auto">{new Date(item.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function CampaignDetailModal({ item, onClose }: { item: CampaignHistoryItem; onClose: () => void }) {
  const content = item.contentResult
  const safeVariations = Array.isArray(content?.post_variations) ? content.post_variations : []
  const safeHashtags = Array.isArray(content?.hashtags) ? content.hashtags : []
  const safeKeywords = Array.isArray(content?.keywords) ? content.keywords : []

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h3 className="text-lg font-semibold">{item.topic}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs flex items-center gap-1">
                {getPlatformIcon(item.platform)} {item.platform}
              </Badge>
              <Badge variant="secondary" className="text-xs">{item.tone}</Badge>
              <span className="text-xs text-muted-foreground">{new Date(item.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <RiCloseLine className="w-5 h-5" />
          </Button>
        </div>
        <ScrollArea className="max-h-[calc(85vh-80px)]">
          <div className="p-4 space-y-4">
            {item.graphicUrl && (
              <div className="rounded-xl overflow-hidden border border-border">
                <img src={item.graphicUrl} alt="" className="w-full h-auto max-h-64 object-contain" />
              </div>
            )}
            {safeVariations.map((v, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-border bg-background/50">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="text-xs">Variation {v?.variation_number ?? idx + 1}</Badge>
                  <span className="text-xs text-muted-foreground font-mono">{v?.character_count ?? 0} chars</span>
                </div>
                <p className="text-sm leading-relaxed">{v?.post_text ?? ''}</p>
              </div>
            ))}
            {safeHashtags.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold mb-2">Hashtags</h4>
                <div className="flex flex-wrap gap-1.5">{safeHashtags.map((h, i) => <Badge key={i} variant="secondary" className="text-xs">{h}</Badge>)}</div>
              </div>
            )}
            {safeKeywords.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold mb-2">Keywords</h4>
                <div className="flex flex-wrap gap-1.5">{safeKeywords.map((k, i) => <Badge key={i} variant="outline" className="text-xs">{k?.keyword ?? ''} ({k?.relevance_score ?? 0}%)</Badge>)}</div>
              </div>
            )}
            {content?.competitor_insights && (
              <div>
                <h4 className="text-sm font-semibold mb-1">Competitor Insights</h4>
                <p className="text-sm text-muted-foreground">{content.competitor_insights}</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

function LoadingState() {
  return (
    <div className="space-y-4">
      <Card className="bg-card/75 backdrop-blur-2xl border border-white/18 shadow-xl">
        <CardHeader className="pb-3">
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <RiLoader4Line className="w-5 h-5 animate-spin text-primary" />
            <span className="text-sm text-muted-foreground">Crafting your content... The AI team is collaborating.</span>
          </div>
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </CardContent>
      </Card>
      <Card className="bg-card/75 backdrop-blur-2xl border border-white/18 shadow-xl">
        <CardHeader className="pb-3">
          <Skeleton className="h-6 w-36" />
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-20 w-20 rounded-2xl" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// ==================== MAIN PAGE ====================

export default function Page() {
  // Navigation
  const [activeView, setActiveView] = useState('dashboard')

  // Form state
  const [formData, setFormData] = useState({
    topic: '',
    platform: '',
    tone: '',
    audience: '',
  })

  // Content state
  const [contentResult, setContentResult] = useState<ContentCampaignManagerResponse | null>(null)
  const [contentLoading, setContentLoading] = useState(false)
  const [contentError, setContentError] = useState<string | null>(null)

  // Graphic state
  const [graphicResult, setGraphicResult] = useState<GraphicDesignerResponse | null>(null)
  const [graphicUrl, setGraphicUrl] = useState<string | null>(null)
  const [graphicLoading, setGraphicLoading] = useState(false)
  const [graphicError, setGraphicError] = useState<string | null>(null)

  // Selected variation & edits
  const [selectedVariation, setSelectedVariation] = useState(1)
  const [editedTexts, setEditedTexts] = useState<Record<number, string>>({})

  // Active agent tracking
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)

  // Sample data toggle
  const [showSample, setShowSample] = useState(false)

  // History
  const [history, setHistory] = useState<CampaignHistoryItem[]>([])
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<CampaignHistoryItem | null>(null)

  // Active tab for results
  const [resultTab, setResultTab] = useState('content')

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('marketing_hub_history')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          setHistory(parsed)
        }
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  // Save history to localStorage
  const saveHistory = useCallback((newHistory: CampaignHistoryItem[]) => {
    setHistory(newHistory)
    try {
      localStorage.setItem('marketing_hub_history', JSON.stringify(newHistory))
    } catch {
      // ignore storage errors
    }
  }, [])

  // Sample data logic
  useEffect(() => {
    if (showSample) {
      setFormData({
        topic: 'Summer product launch - Sustainable fashion collection',
        platform: 'Instagram',
        tone: 'Professional',
        audience: 'Fashion-forward millennials and Gen-Z consumers interested in eco-friendly and sustainable clothing options.',
      })
      setContentResult(SAMPLE_CONTENT)
      setGraphicResult(SAMPLE_GRAPHIC)
      setGraphicUrl('https://placehold.co/1080x1080/FF6B35/FFFFFF?text=Summer+Collection')
      setSelectedVariation(1)
      setEditedTexts({})
      setContentError(null)
      setGraphicError(null)
    } else {
      // only reset if coming back from sample
      setFormData({ topic: '', platform: '', tone: '', audience: '' })
      setContentResult(null)
      setGraphicResult(null)
      setGraphicUrl(null)
      setEditedTexts({})
      setContentError(null)
      setGraphicError(null)
    }
  }, [showSample])

  // Parse agent result (handles string or object)
  function parseAgentResult<T>(rawResult: unknown): T | null {
    if (!rawResult) return null
    if (typeof rawResult === 'string') {
      try {
        return JSON.parse(rawResult) as T
      } catch {
        return null
      }
    }
    return rawResult as T
  }

  // Generate content
  const handleGenerateContent = async () => {
    if (!formData.topic || !formData.platform || !formData.tone) return

    setContentLoading(true)
    setContentError(null)
    setContentResult(null)
    setGraphicResult(null)
    setGraphicUrl(null)
    setGraphicError(null)
    setEditedTexts({})
    setActiveAgentId(CONTENT_MANAGER_ID)
    setResultTab('content')

    try {
      const message = `Content Brief:
Topic: ${formData.topic}
Platform: ${formData.platform}
Tone: ${formData.tone}
${formData.audience ? `Audience/Context: ${formData.audience}` : ''}

Please generate optimized social media content for this brief.`

      const result = await callAIAgent(message, CONTENT_MANAGER_ID)

      if (result.success) {
        const parsed = parseAgentResult<ContentCampaignManagerResponse>(result?.response?.result)
        if (parsed) {
          setContentResult(parsed)
          setSelectedVariation(parsed?.post_variations?.[0]?.variation_number ?? 1)

          // Save to history
          const historyItem: CampaignHistoryItem = {
            id: generateId(),
            topic: formData.topic,
            platform: formData.platform,
            tone: formData.tone,
            contentResult: parsed,
            graphicResult: null,
            graphicUrl: null,
            createdAt: new Date().toISOString(),
            selectedVariation: parsed?.post_variations?.[0]?.variation_number ?? 1,
          }
          saveHistory([historyItem, ...history])
        } else {
          setContentError('Could not parse the agent response. The response format was unexpected.')
        }
      } else {
        setContentError(result?.error ?? result?.response?.message ?? 'Failed to generate content. Please try again.')
      }
    } catch (err) {
      setContentError(err instanceof Error ? err.message : 'An unexpected error occurred.')
    } finally {
      setContentLoading(false)
      setActiveAgentId(null)
    }
  }

  // Generate graphic
  const handleGenerateGraphic = async () => {
    if (!contentResult) return

    const safeVariations = Array.isArray(contentResult?.post_variations) ? contentResult.post_variations : []
    const selectedVar = safeVariations.find(v => v?.variation_number === selectedVariation) ?? safeVariations[0]
    const postText = editedTexts[selectedVariation] ?? selectedVar?.post_text ?? ''

    if (!postText) return

    setGraphicLoading(true)
    setGraphicError(null)
    setGraphicResult(null)
    setGraphicUrl(null)
    setActiveAgentId(GRAPHIC_DESIGNER_ID)

    try {
      const message = `Create a branded social media graphic for ${formData.platform}.
Post content: ${postText}
Tone: ${formData.tone}
Topic: ${formData.topic}
Design a visually appealing graphic that complements this social media post.`

      const result = await callAIAgent(message, GRAPHIC_DESIGNER_ID)

      if (result.success) {
        const parsed = parseAgentResult<GraphicDesignerResponse>(result?.response?.result)
        if (parsed) {
          setGraphicResult(parsed)
        }

        // Extract image URL from module_outputs
        const imageFiles = Array.isArray(result?.module_outputs?.artifact_files)
          ? result.module_outputs.artifact_files
          : Array.isArray((result?.response as any)?.module_outputs?.artifact_files)
            ? (result.response as any).module_outputs.artifact_files
            : []
        if (imageFiles.length > 0 && imageFiles[0]?.file_url) {
          setGraphicUrl(imageFiles[0].file_url)
        }

        // Update the latest history entry
        if (history.length > 0) {
          const updatedHistory = [...history]
          updatedHistory[0] = {
            ...updatedHistory[0],
            graphicResult: parsed,
            graphicUrl: imageFiles.length > 0 ? imageFiles[0]?.file_url ?? null : null,
          }
          saveHistory(updatedHistory)
        }
      } else {
        setGraphicError(result?.error ?? result?.response?.message ?? 'Failed to generate graphic. Please try again.')
      }
    } catch (err) {
      setGraphicError(err instanceof Error ? err.message : 'An unexpected error occurred.')
    } finally {
      setGraphicLoading(false)
      setActiveAgentId(null)
    }
  }

  const hasContent = contentResult !== null

  return (
    <ErrorBoundary>
      <div style={THEME_VARS} className="min-h-screen bg-background text-foreground font-sans" >
        {/* Gradient background overlay */}
        <div className="fixed inset-0 -z-10" style={{ background: 'linear-gradient(135deg, hsl(30 50% 97%) 0%, hsl(20 45% 95%) 35%, hsl(40 40% 96%) 70%, hsl(15 35% 97%) 100%)' }} />

        {/* Sidebar */}
        <SidebarNav activeView={activeView} setActiveView={setActiveView} />

        {/* Main Content */}
        <div className="ml-[260px] min-h-screen">
          {/* Top bar */}
          <div className="sticky top-0 z-20 bg-background/60 backdrop-blur-xl border-b border-border">
            <div className="flex items-center justify-between px-6 py-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">{activeView === 'dashboard' ? 'Content Studio' : 'Campaign History'}</h2>
                <p className="text-xs text-muted-foreground">{activeView === 'dashboard' ? 'Create optimized social media content with your AI marketing team' : 'Browse and review your past campaigns'}</p>
              </div>
              <div className="flex items-center gap-3">
                <Label htmlFor="sample-toggle" className="text-xs text-muted-foreground">Sample Data</Label>
                <Switch id="sample-toggle" checked={showSample} onCheckedChange={setShowSample} />
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeView === 'dashboard' ? (
              <div className="max-w-6xl mx-auto space-y-6">
                {/* Content Brief Form */}
                <ContentBriefForm
                  formData={formData}
                  setFormData={setFormData}
                  onGenerate={handleGenerateContent}
                  isLoading={contentLoading}
                />

                {/* Error Display - Content */}
                {contentError && (
                  <div className="flex items-start gap-3 p-4 rounded-xl border-2 border-destructive/30 bg-destructive/5">
                    <RiAlertLine className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-destructive">Content generation failed</p>
                      <p className="text-xs text-muted-foreground mt-1">{contentError}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleGenerateContent} className="flex-shrink-0">
                      <RiRefreshLine className="w-3.5 h-3.5 mr-1" /> Try Again
                    </Button>
                  </div>
                )}

                {/* Loading State */}
                {contentLoading && <LoadingState />}

                {/* Results */}
                {hasContent && !contentLoading && (
                  <div>
                    <Tabs value={resultTab} onValueChange={setResultTab}>
                      <TabsList className="mb-4 bg-card/75 backdrop-blur border border-border">
                        <TabsTrigger value="content" className="flex items-center gap-1.5">
                          <RiQuillPenLine className="w-4 h-4" /> Content
                        </TabsTrigger>
                        <TabsTrigger value="seo" className="flex items-center gap-1.5">
                          <RiLineChartLine className="w-4 h-4" /> SEO Analysis
                        </TabsTrigger>
                        <TabsTrigger value="graphic" className="flex items-center gap-1.5">
                          <RiImageLine className="w-4 h-4" /> Graphic
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="content">
                        <PostVariationsPanel
                          variations={contentResult?.post_variations ?? []}
                          selectedVariation={selectedVariation}
                          setSelectedVariation={setSelectedVariation}
                          editedTexts={editedTexts}
                          setEditedTexts={setEditedTexts}
                        />
                      </TabsContent>

                      <TabsContent value="seo">
                        <SEOAnalysisPanel content={contentResult!} />
                      </TabsContent>

                      <TabsContent value="graphic">
                        {/* Error Display - Graphic */}
                        {graphicError && (
                          <div className="flex items-start gap-3 p-4 rounded-xl border-2 border-destructive/30 bg-destructive/5 mb-4">
                            <RiAlertLine className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-destructive">Graphic generation failed</p>
                              <p className="text-xs text-muted-foreground mt-1">{graphicError}</p>
                            </div>
                            <Button variant="outline" size="sm" onClick={handleGenerateGraphic} className="flex-shrink-0">
                              <RiRefreshLine className="w-3.5 h-3.5 mr-1" /> Try Again
                            </Button>
                          </div>
                        )}
                        <GraphicPanel
                          graphicResult={graphicResult}
                          graphicUrl={graphicUrl}
                          isLoading={graphicLoading}
                          onGenerate={handleGenerateGraphic}
                          onRegenerate={handleGenerateGraphic}
                          hasContent={hasContent}
                        />
                      </TabsContent>
                    </Tabs>
                  </div>
                )}

                {/* Empty State */}
                {!hasContent && !contentLoading && !contentError && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 shadow-lg">
                      <RiSparklingLine className="w-12 h-12 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Start by describing your content topic above</h3>
                    <p className="text-sm text-muted-foreground max-w-md leading-relaxed">Fill in the content brief with your topic, platform, and tone. Your AI marketing team will collaborate to create optimized posts, SEO analysis, and branded graphics.</p>
                    <div className="flex items-center gap-6 mt-8">
                      <div className="flex flex-col items-center gap-2 text-center">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><RiQuillPenLine className="w-5 h-5 text-primary" /></div>
                        <span className="text-xs text-muted-foreground">Copywriting</span>
                      </div>
                      <RiArrowRightLine className="w-4 h-4 text-muted-foreground" />
                      <div className="flex flex-col items-center gap-2 text-center">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><RiLineChartLine className="w-5 h-5 text-primary" /></div>
                        <span className="text-xs text-muted-foreground">SEO Analysis</span>
                      </div>
                      <RiArrowRightLine className="w-4 h-4 text-muted-foreground" />
                      <div className="flex flex-col items-center gap-2 text-center">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><RiBrushLine className="w-5 h-5 text-primary" /></div>
                        <span className="text-xs text-muted-foreground">Graphic Design</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Agent Status (inline during loading) */}
                {(contentLoading || graphicLoading) && (
                  <Card className="bg-card/50 backdrop-blur border border-border">
                    <CardContent className="py-3 px-4">
                      <AgentStatusPanel activeAgentId={activeAgentId} />
                    </CardContent>
                  </Card>
                )}
              </div>
            ) : (
              <div className="max-w-5xl mx-auto">
                <HistoryView
                  history={history}
                  onSelectCampaign={setSelectedHistoryItem}
                />
              </div>
            )}
          </div>
        </div>

        {/* History Detail Modal */}
        {selectedHistoryItem && (
          <CampaignDetailModal item={selectedHistoryItem} onClose={() => setSelectedHistoryItem(null)} />
        )}
      </div>
    </ErrorBoundary>
  )
}
