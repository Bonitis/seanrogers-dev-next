import React, { useState } from 'react'
import { Check, Copy } from 'lucide-react'

import { Button } from '@/components/ui/button'

const CodeBlock: React.FC<{ code: string; lang?: string }> = ({
  code,
  lang,
}) => {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative">
      <pre className="!pt-12">
        <code className={lang ? `language-${lang}` : undefined}>{code}</code>
      </pre>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={copied ? 'Copied' : 'Copy code'}
        title={copied ? 'Copied' : 'Copy code'}
        onClick={copy}
        className="absolute right-2 top-2 h-8 w-8 bg-slate-700/60 text-slate-200 hover:bg-slate-600 hover:text-white"
      >
        {copied ? <Check /> : <Copy />}
      </Button>
    </div>
  )
}

export default CodeBlock
