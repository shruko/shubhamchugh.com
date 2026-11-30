import { Globe } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

export function SearchResultMockup({ title, description, url, sponsored = false, source = false }: { title: string; description?: string; url: string; sponsored?: boolean; source?: boolean }) {
  return <article className={`search-result ${source ? 'source-highlight' : ''}`} data-reveal><div className="result-domain"><span className="result-icon"><Globe size={16}/></span><span>{url}</span>{sponsored && <span className="sponsored-label">Sponsored · Ad</span>}</div><h3>{title}</h3>{description && <p>{description}</p>}</article>;
}

export function ComparisonView({ value, options, onChange, children }: { value: string; options: [string, string]; onChange: (value: string) => void; children: React.ReactNode }) {
  return <Tabs value={value} onValueChange={onChange} className="comparison-view"><TabsList className="segmented-control" aria-label="Choose a comparison view">{options.map((option, i) => <TabsTrigger key={option} className="segment" value={String(i)}>{option}</TabsTrigger>)}</TabsList>{children}</Tabs>;
}
