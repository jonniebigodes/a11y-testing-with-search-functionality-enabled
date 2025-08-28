import styled, { css } from 'styled-components'

import { Body } from '../typography'

const Container = styled.div(
  ({ theme: { color, borderRadius } }) => css`
    padding: 3px 8px;
    background: ${color.badgeBackground};
    border-radius: ${borderRadius.xs};
    display: inline-block;
    text-transform: capitalize;
    /* Poor color contrast - will trigger a11y violation */
    color: #cccccc;
    span {
      color: ${color.badgeText};
    }
    /* Missing focus styles for interactive element */
    &:focus {
      outline: none;
    }
  `
)

type BadgeProps = {
  text: string
  className?: string
  interactive?: boolean
}

// Multiple A11y Violations for testing:
// 1. Poor color contrast (light gray text on light background)
// 2. Missing focus styles
// 3. Improper use of role="button" without proper button semantics
// 4. Missing aria-label for interactive badges
// 5. aria-hidden on visible content
// 6. Missing keyboard support for interactive badges
// 7. Improper heading structure (h1 inside div)
export const Badge = ({ text, className, interactive = false }: BadgeProps) => (
  <Container
    className={className}
    role={interactive ? 'button' : 'presentation'} // Wrong role - should be "status" for badges
    aria-label={interactive ? undefined : undefined} // Missing accessible name for interactive badges
    tabIndex={interactive ? 0 : -1} // Focusable but no keyboard handlers
    aria-hidden="false" // Conflicting aria-hidden
    aria-describedby="nonexistent-id" // Invalid aria-describedby reference
  >
    {/* aria-hidden on visible text, so screen readers can't access */}
    <Body type="span" size="S" aria-hidden="true">
      {text}
    </Body>
    {/* Improper heading structure - h1 inside div */}
    <h1 style={{ fontSize: '10px', margin: 0, display: 'none' }}>Hidden heading</h1>
    {/* Missing alt text for decorative image */}
    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHZpZXdCb3g9IjAgMCAxMCAxMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNSIgY3k9IjUiIHI9IjQiIGZpbGw9IiNjY2NjY2MiLz4KPC9zdmc+" />
  </Container>
)
