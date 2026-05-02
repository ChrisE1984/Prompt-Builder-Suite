import { useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PromptPreviewProps {
  prompt: string;
  onReset: () => void;
}

export function PromptPreview({ prompt, onReset }: PromptPreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const charCount = prompt.length;
  const tokenCount = Math.floor(charCount / 4);

  return (
    <div className="sticky top-6 flex flex-col h-[calc(100vh-8rem)] bg-card border border-border rounded-xl shadow-lg overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          Generated Prompt
        </h3>
        <Button variant="ghost" size="sm" onClick={onReset} className="h-8 gap-2">
          <RefreshCw className="w-4 h-4" />
          Reset
        </Button>
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto bg-card relative">
        {prompt ? (
          <p className="whitespace-pre-wrap text-foreground font-mono text-sm leading-relaxed">
            {prompt}
          </p>
        ) : (
          <p className="text-muted-foreground italic text-sm">
            Fill out the form to generate your prompt...
          </p>
        )}
      </div>

      <div className="p-4 border-t border-border bg-muted/30 flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{charCount} characters</span>
          <span>~{tokenCount} tokens</span>
        </div>
        <Button 
          onClick={handleCopy} 
          disabled={!prompt}
          className="w-full h-12 text-base font-medium transition-all"
        >
          {copied ? (
            <>
              <Check className="w-5 h-5 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-5 h-5 mr-2" />
              Copy Prompt
            </>
          )}
        </Button>
      </div>
    </div>
  );
}