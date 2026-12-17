/**
 * Illustrative decorative code block for the Cinematic Developer Workspace.
 * Rendered with semantic HTML & lightweight CSS tokens (zero heavy editor libraries).
 */
export function WorkspaceCode() {
  return (
    <pre
      aria-hidden="true"
      className="overflow-x-auto px-4 py-4 font-[var(--font-mono)] text-[12px] leading-[1.7] sm:px-5 sm:py-5 sm:text-[13px]"
    >
      <code>
        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">01</span>
          <span className="cn-tok-comment">{'// Ideas into applications'}</span>
        </span>

        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">02</span>
          <span>&nbsp;</span>
        </span>

        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">03</span>
          <span>
            <span className="cn-tok-keyword">const</span>{' '}
            <span className="cn-tok-ident">developer</span>{' '}
            <span className="cn-tok-punct">=</span>{' '}
            <span className="cn-tok-punct">{'{'}</span>
          </span>
        </span>

        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">04</span>
          <span>
            &nbsp;&nbsp;<span className="cn-tok-prop">name</span>
            <span className="cn-tok-punct">:</span>{' '}
            <span className="cn-tok-string">{'"Gowtham"'}</span>
            <span className="cn-tok-punct">,</span>
          </span>
        </span>

        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">05</span>
          <span>
            &nbsp;&nbsp;<span className="cn-tok-prop">focus</span>
            <span className="cn-tok-punct">:</span>{' '}
            <span className="cn-tok-string">{'"Full Stack"'}</span>
            <span className="cn-tok-punct">,</span>
          </span>
        </span>

        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">06</span>
          <span>
            &nbsp;&nbsp;<span className="cn-tok-prop">stack</span>
            <span className="cn-tok-punct">:</span>{' '}
            <span className="cn-tok-punct">[</span>
          </span>
        </span>

        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">07</span>
          <span>
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="cn-tok-string">{'"React"'}</span>
            <span className="cn-tok-punct">,</span>{' '}
            <span className="cn-tok-string">{'"Node.js"'}</span>
            <span className="cn-tok-punct">,</span>
          </span>
        </span>

        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">08</span>
          <span>
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="cn-tok-string">{'"Python"'}</span>
            <span className="cn-tok-punct">,</span>{' '}
            <span className="cn-tok-string">{'"MySQL"'}</span>
          </span>
        </span>

        <span data-code-line className="flex gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">09</span>
          <span>
            &nbsp;&nbsp;<span className="cn-tok-punct">]</span>
          </span>
        </span>

        <span data-code-line className="flex items-center gap-4">
          <span className="w-5 shrink-0 select-none text-right text-[#52525b]">10</span>
          <span className="inline-flex items-center">
            <span className="cn-tok-punct">{'};'}</span>
            <span
              className="cn-editor-cursor ml-1.5 inline-block h-3.5 w-[2px] bg-[var(--color-cherry-red)]"
              aria-hidden="true"
            />
          </span>
        </span>
      </code>
    </pre>
  );
}
