import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface WritingTemplateProps {
  title: string;
  templates: string[];
}

export function WritingTemplate({ title, templates }: WritingTemplateProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-bold text-accent uppercase tracking-wider">{title}</h4>
      <div className="grid gap-3">
        {templates.map((text, idx) => (
          <div 
            key={idx}
            className="flex items-center justify-between gap-4 p-4 rounded-xl bg-navy-900/50 border border-navy-700 group hover:border-accent/50 transition-all"
          >
            <p className="text-gray-200 font-mono text-sm">{text}</p>
            <button
              onClick={() => copyToClipboard(text, idx)}
              className="p-2 rounded-lg bg-navy-800 text-gray-400 hover:text-accent hover:bg-navy-700 transition-colors"
              title="Copy to clipboard"
            >
              {copiedIndex === idx ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
