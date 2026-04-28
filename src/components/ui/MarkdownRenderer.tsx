import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { cn } from '@/lib/utils'

interface MarkdownRendererProps {
  content: string
  className?: string
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  return (
    <div className={cn('markdown-body', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-10 mb-4 text-4xl font-bold text-[var(--prophero-text-primary)] leading-tight">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-8 mb-3 text-3xl font-bold text-[var(--prophero-text-primary)] leading-snug">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 mb-2 text-2xl font-semibold text-[var(--prophero-text-primary)] leading-snug">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-4 text-base text-[var(--prophero-text-body)] leading-relaxed">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="mb-4 ml-6 list-disc space-y-1 text-[var(--prophero-text-body)]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 ml-6 list-decimal space-y-1 text-[var(--prophero-text-body)]">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-base leading-relaxed">{children}</li>
          ),
          strong: ({ children }) => (
            <strong className="text-lg font-semibold text-[var(--prophero-text-primary)]">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-[var(--prophero-text-body)]">{children}</em>
          ),
          code: ({ children, className }) => {
            const isBlock = className?.includes('language-')
            if (isBlock) {
              return (
                <code className="block w-full overflow-x-auto rounded-lg bg-[var(--prophero-surface)] border border-[var(--prophero-border)] p-4 font-mono text-sm text-[var(--prophero-text-body)]">
                  {children}
                </code>
              )
            }
            return (
              <code className="rounded bg-[var(--prophero-surface)] border border-[var(--prophero-border)] px-1.5 py-0.5 font-mono text-sm text-[var(--prophero-text-brand)]">
                {children}
              </code>
            )
          },
          blockquote: ({ children }) => (
            <blockquote className="my-4 border-l-4 border-[var(--prophero-border-blue)] pl-4 text-[var(--prophero-text-secondary)] italic">
              {children}
            </blockquote>
          ),
          hr: () => (
            <hr className="my-6 border-[var(--prophero-border)]" />
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--prophero-text-brand)] underline underline-offset-2 transition-colors hover:text-[var(--prophero-text-brand-hover)]"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
