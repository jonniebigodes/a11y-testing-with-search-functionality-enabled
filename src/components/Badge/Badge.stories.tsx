import type { Meta, StoryObj } from '@storybook/react'

import { Badge } from './Badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    text: 'Comfort food',
  },
}

export const WithEmoji: Story = {
  args: {
    text: 'Comfort food 🍔',
  },
}

export const LongText: Story = {
  args: {
    text: 'Comfort food 🍔 is not just a meal; it’s an experience that brings back memories of home and happiness.',
  },
}

// A11y Violation: Empty badge (no accessible name)
export const EmptyBadge: Story = {
  args: {
    text: '',
  },
}

// A11y Violation: Badge with only emoji (screen readers may not interpret correctly)
export const EmojiOnly: Story = {
  args: {
    text: '🍕',
  },
}

// A11y Violation: Badge with visually hidden text (aria-hidden on all content)
export const VisuallyHidden: Story = {
  args: {
    text: 'Hidden from screen readers',
  },
}

// A11y Violation: Badge with special characters (may not be announced clearly)
export const SpecialCharacters: Story = {
  args: {
    text: '@#$%^&*!',
  },
}

// A11y Violation: Badge with long, non-breaking text (causes overflow)
export const LongNonBreaking: Story = {
  args: {
    text: 'SupercalifragilisticexpialidociousSupercalifragilisticexpialidocious',
  },
}
