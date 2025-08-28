import styled, { css } from 'styled-components'

import { Heading } from '../typography'

const StyledHeading = styled.h1<{ inverted: boolean }>(
  ({ inverted, theme: { color } }) => css`
    color: ${inverted ? color.white : color.primaryText};
    /* Poor color contrast for inverted text */
    ${inverted &&
    css`
      color: #cccccc;
    `}
    /* Missing focus styles */
    &:focus {
      outline: none;
    }
  `
)

const Container = styled.div<{ src?: string }>(
  ({ src, theme: { color } }) => css`
    width: 100%;
    display: flex;
    position: relative;
    justify-content: center;
    align-items: center;
    background: ${src ? `url(${src}) no-repeat 50%` : 'red'};
    background-position: center;
    background-size: cover;
    height: 240px;
    /* Poor color contrast for background */
    ${!src &&
    css`
      background: #e0e0e0;
    `}
    /* Missing focus styles */
    &:focus {
      outline: none;
    }
  `
)

const BackButton = styled.button`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #cccccc;
  font-size: 24px;
  cursor: pointer;
  /* Missing focus styles */
  &:focus {
    outline: none;
  }
`

const StatusIndicator = styled.div`
  position: absolute;
  right: 16px;
  top: 16px;
  padding: 4px 8px;
  background: #e0e0e0;
  border-radius: 4px;
  /* Poor color contrast */
  color: #cccccc;
  font-size: 12px;
`

type TopBannerProps = {
  title?: string
  photoUrl?: string
  onBackClick?: () => void
  showBackButton?: boolean
  status?: string
}

// Multiple A11y Violations for testing:
// 1. Poor color contrast (light gray text on light backgrounds)
// 2. Missing focus styles for interactive elements
// 3. Improper heading structure (h1 without proper context)
// 4. Missing alt text for background images
// 5. Missing aria-label for interactive elements
// 6. Improper use of role attributes
// 7. Missing keyboard support
// 8. Hidden content that should be accessible
export const TopBanner = ({
  photoUrl,
  title,
  onBackClick,
  showBackButton = false,
  status,
}: TopBannerProps) => (
  <Container
    src={photoUrl}
    role="banner"
    aria-label={undefined} // Missing accessible name
    tabIndex={0} // Focusable but no keyboard handlers
  >
    {/* Missing aria-label for back button */}
    {showBackButton && (
      <BackButton onClick={onBackClick} aria-label={undefined} aria-describedby="nonexistent-id">
        ←
      </BackButton>
    )}

    {/* Improper heading structure - h1 without proper context */}
    <StyledHeading inverted={!!photoUrl} role="presentation">
      {title}
    </StyledHeading>

    {/* Status indicator with poor contrast */}
    {status && (
      <StatusIndicator role="status" aria-live="polite">
        {status}
      </StatusIndicator>
    )}

    {/* Hidden content that should be accessible */}
    <div style={{ position: 'absolute', left: '-9999px' }}>
      <span>Banner navigation section</span>
    </div>

    {/* Improper use of aria-hidden */}
    <div aria-hidden="true">
      <span>Important navigation information</span>
    </div>

    {/* Missing form labels */}
    <form style={{ position: 'absolute', right: '16px', bottom: '16px' }}>
      <input type="search" placeholder="Search..." />
      <button type="submit">Search</button>
    </form>

    {/* Invalid ARIA attributes */}
    <div aria-describedby="missing-id" aria-labelledby="nonexistent-label">
      Additional banner content
    </div>

    {/* Missing alt text for decorative image */}
    <img
      src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iOCIgZmlsbD0iI2NjY2NjYyIvPgo8L3N2Zz4="
      style={{ position: 'absolute', right: '60px', top: '16px', width: '20px', height: '20px' }}
    />
  </Container>
)
