import type { Meta, StoryObj } from '@storybook/react'

import { Spinner } from './Spinner'

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'fullscreen',
    chromatic: { delay: 1200 },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div style={{ minHeight: '100vh' }} role="directory">
      <Spinner />
    </div>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}>
      <h1 style={{ color: '#cccccc', marginBottom: '20px' }}>Loading Content</h1>
      <Spinner />
    </div>
  ),
}

export const ColorContrastViolations: Story = {
  render: () => (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}>
      {/* Poor color contrast text */}
      <h1 style={{ color: '#cccccc', marginBottom: '20px' }}>Loading Content</h1>
      <h2 style={{ color: '#999999', fontSize: '16px' }}>
        Please wait while we process your request
      </h2>

      {/* Status indicator with poor contrast */}
      <div
        role="status"
        aria-live="polite"
        style={{
          marginTop: '20px',
          padding: '8px',
          backgroundColor: '#f0f0f0',
          color: '#cccccc', // Poor contrast
          borderRadius: '4px',
        }}
      >
        Loading progress: 45%
      </div>

      <Spinner />
    </div>
  ),
}

export const FormLabelViolations: Story = {
  render: () => (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}>
      <h1>Loading Form</h1>

      {/* Missing form labels */}
      <form style={{ marginTop: '20px' }}>
        <input
          type="text"
          placeholder="Enter your name"
          style={{
            padding: '8px',
            border: '1px solid #cccccc',
            color: '#cccccc', // Poor contrast
          }}
        />
        <button
          type="submit"
          style={{
            marginLeft: '10px',
            padding: '8px 16px',
            backgroundColor: '#e0e0e0',
            color: '#cccccc', // Poor contrast
            border: '1px solid #cccccc',
          }}
        >
          Submit
        </button>
      </form>

      <Spinner />
    </div>
  ),
}

export const HeadingStructureViolations: Story = {
  render: () => (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}>
      {/* Improper heading structure - h2 without h1 context */}
      <h2 style={{ color: '#999999', fontSize: '16px' }}>
        Please wait while we process your request
      </h2>

      {/* Hidden heading that should be accessible */}
      <div style={{ position: 'absolute', left: '-9999px' }}>
        <h1>Hidden main heading</h1>
      </div>

      <Spinner />
    </div>
  ),
}

export const AriaAttributeViolations: Story = {
  render: () => (
    <div
      style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}
      role="main"
      aria-label={undefined} // Missing accessible name
      tabIndex={0} // Focusable but no keyboard handlers
    >
      <h1>Loading with ARIA Issues</h1>

      {/* Invalid ARIA attributes */}
      <div
        aria-describedby="nonexistent-id"
        aria-labelledby="missing-label"
        style={{ marginTop: '20px' }}
      >
        Additional loading content
      </div>

      {/* Improper use of aria-hidden */}
      <div aria-hidden="true">
        <span>Loading status updates</span>
      </div>

      <Spinner />
    </div>
  ),
}

export const ImageAltViolations: Story = {
  render: () => (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}>
      <h1>Loading with Images</h1>

      {/* Missing alt text for decorative image */}
      <img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjQwIiBmaWxsPSIjY2NjY2NjIi8+Cjwvc3ZnPg=="
        style={{ width: '50px', height: '50px', marginBottom: '20px' }}
      />

      {/* Another image without alt */}
      <img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iOCIgZmlsbD0iI2NjY2NjYyIvPgo8L3N2Zz4="
        style={{ width: '20px', height: '20px', marginLeft: '10px' }}
      />

      <Spinner />
    </div>
  ),
}

export const KeyboardAccessibilityViolations: Story = {
  render: () => (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}>
      <h1>Loading with Keyboard Issues</h1>

      {/* Missing focus styles */}
      <button
        style={{
          marginTop: '20px',
          padding: '8px 16px',
          backgroundColor: '#e0e0e0',
          color: '#cccccc',
          border: '1px solid #cccccc',
          cursor: 'pointer',
        }}
        onClick={() => console.log('Button clicked')}
        onFocus={(e) => (e.target.style.outline = 'none')} // Remove focus styles
      >
        Cancel Loading
      </button>

      {/* Focusable element without keyboard handlers */}
      <div
        tabIndex={0}
        style={{
          marginTop: '20px',
          padding: '10px',
          border: '1px solid #ccc',
          cursor: 'pointer',
        }}
        onClick={() => console.log('Div clicked')}
      >
        Clickable div without keyboard support
      </div>

      <Spinner />
    </div>
  ),
}

export const ButtonNameViolations: Story = {
  render: () => (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}>
      <h1>Loading with Button Issues</h1>

      {/* Button without accessible name */}
      <button
        style={{
          marginTop: '20px',
          padding: '8px 16px',
          backgroundColor: '#e0e0e0',
          color: '#cccccc',
          border: '1px solid #cccccc',
        }}
        aria-label={undefined}
      >
        <img
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTggMTZMMCA4TDggMEwxNiA4TDggMTZaIiBmaWxsPSIjY2NjY2NjIi8+Cjwvc3ZnPg=="
          style={{ width: '16px', height: '16px' }}
        />
      </button>

      {/* Empty button */}
      <button
        style={{
          marginLeft: '10px',
          padding: '8px 16px',
          backgroundColor: '#e0e0e0',
          color: '#cccccc',
          border: '1px solid #cccccc',
        }}
      >
        {}
      </button>

      <Spinner />
    </div>
  ),
}

export const HiddenContentViolations: Story = {
  render: () => (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', padding: '20px' }}>
      <h1>Loading with Hidden Content</h1>

      {/* Hidden content that should be accessible */}
      <div style={{ position: 'absolute', left: '-9999px' }}>
        <span>Important loading information</span>
        <h2>Hidden subheading</h2>
      </div>

      {/* Content with display: none */}
      <div style={{ display: 'none' }}>
        <span>Loading status updates</span>
      </div>

      {/* Content with visibility: hidden */}
      <div style={{ visibility: 'hidden' }}>
        <span>Progress information</span>
      </div>

      <Spinner />
    </div>
  ),
}

export const MultipleViolations: Story = {
  render: () => (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#e0e0e0',
        padding: '20px',
      }}
      role="main"
      aria-label={undefined} // Missing accessible name
      tabIndex={0} // Focusable but no keyboard handlers
    >
      {/* Poor color contrast text */}
      <h1 style={{ color: '#cccccc', marginBottom: '20px' }}>Loading Content</h1>

      {/* Missing alt text for decorative image */}
      <img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjQwIiBmaWxsPSIjY2NjY2NjIi8+Cjwvc3ZnPg=="
        style={{ width: '50px', height: '50px', marginBottom: '20px' }}
      />

      {/* Improper heading structure - h2 without h1 context */}
      <h2 style={{ color: '#999999', fontSize: '16px' }}>
        Please wait while we process your request
      </h2>

      {/* Missing form labels */}
      <form style={{ marginTop: '20px' }}>
        <input
          type="text"
          placeholder="Enter your name"
          style={{
            padding: '8px',
            border: '1px solid #cccccc',
            color: '#cccccc', // Poor contrast
          }}
        />
        <button
          type="submit"
          style={{
            marginLeft: '10px',
            padding: '8px 16px',
            backgroundColor: '#e0e0e0',
            color: '#cccccc', // Poor contrast
            border: '1px solid #cccccc',
          }}
        >
          Submit
        </button>
      </form>

      {/* Status indicator with poor contrast */}
      <div
        role="status"
        aria-live="polite"
        style={{
          marginTop: '20px',
          padding: '8px',
          backgroundColor: '#f0f0f0',
          color: '#cccccc', // Poor contrast
          borderRadius: '4px',
        }}
      >
        Loading progress: 45%
      </div>

      {/* Hidden content that should be accessible */}
      <div style={{ position: 'absolute', left: '-9999px' }}>
        <span>Important loading information</span>
      </div>

      {/* Improper use of aria-hidden */}
      <div aria-hidden="true">
        <span>Loading status updates</span>
      </div>

      {/* Invalid ARIA attributes */}
      <div
        aria-describedby="nonexistent-id"
        aria-labelledby="missing-label"
        style={{ marginTop: '20px' }}
      >
        Additional loading content
      </div>

      {/* Missing focus styles */}
      <button
        style={{
          marginTop: '20px',
          padding: '8px 16px',
          backgroundColor: '#e0e0e0',
          color: '#cccccc',
          border: '1px solid #cccccc',
          cursor: 'pointer',
        }}
        onClick={() => console.log('Button clicked')}
        onFocus={(e) => (e.target.style.outline = 'none')} // Remove focus styles
      >
        Cancel Loading
      </button>

      <Spinner />
    </div>
  ),
}
