export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-5">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
          {eyebrow}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>
      {action}
    </header>
  )
}