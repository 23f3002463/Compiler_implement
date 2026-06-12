export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto w-full max-w-6xl px-4 text-sm text-slate-600 sm:px-6">
        <div className="font-semibold text-slate-900">Phases of Compiler</div>
        <div className="mt-1">
          Built as an educational visualization of the standard compiler pipeline: lexical analysis → syntax analysis →
          semantic analysis → intermediate code generation → code optimization → code generation.
        </div>
      </div>
    </footer>
  )
}

