import { BodyText, Heading, MonoLabel } from '../common';

/**
 * Editorial Biography & Introduction Block.
 * Presents Gowtham's verified narrative in four readable paragraphs
 * alongside a clean, restrained list of professional interests.
 */
export function AboutNarrative({
  introHeading,
  title,
  tagline,
  paragraphs = [],
  interests = [],
}) {
  return (
    <div className="max-w-[64ch]">
      <div data-about-intro className="mb-6">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <Heading as="h3" level="h2" className="text-[var(--color-primary-text)]">
            {introHeading}
          </Heading>
          {title && (
            <MonoLabel tone="accent" className="font-medium">
              {title}
            </MonoLabel>
          )}
        </div>

        {tagline && (
          <p className="mt-3 font-[var(--font-display)] text-lg font-medium leading-snug text-[var(--color-primary-text)]/90 sm:text-xl">
            {tagline}
          </p>
        )}
      </div>

      {/* Four Verified Biography Paragraphs */}
      <div className="space-y-4 sm:space-y-5">
        {paragraphs.map((paragraph, index) => (
          <BodyText
            key={index}
            data-about-paragraph
            size="body"
            className="text-[15.5px] leading-[1.75] text-[var(--color-secondary-text)] sm:text-base"
          >
            {paragraph}
          </BodyText>
        ))}
      </div>

      {/* Restrained Editorial Focus Areas */}
      {interests.length > 0 && (
        <div
          data-about-interests
          className="mt-7 border-t border-[var(--color-hairline)] pt-5"
        >
          <MonoLabel tone="muted" className="mb-2.5 block text-[11px]">
            CORE FOCUS AREAS
          </MonoLabel>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {interests.map((interest, idx) => (
              <li
                key={interest}
                className="inline-flex items-center gap-3 font-[var(--font-sans)] text-sm text-[var(--color-primary-text)]/85"
              >
                <span>{interest}</span>
                {idx < interests.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-[var(--color-cherry-red)]"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
