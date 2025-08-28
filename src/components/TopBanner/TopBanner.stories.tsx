import type { Meta, StoryObj } from '@storybook/react'

import { TopBanner } from './TopBanner'

const meta = {
  title: 'Components/TopBanner',
  component: TopBanner,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof TopBanner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Categories',
  },
}

export const WithImage: Story = {
  args: {
    ...Default.args,
    photoUrl:
      'https://images.unsplash.com/photo-1426869981800-95ebf51ce900?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=20',
  },
}

export const WithBackButton: Story = {
  args: {
    ...Default.args,
    title: 'Restaurant Details',
    showBackButton: true,
    onBackClick: () => console.log('Back clicked'),
  },
}

export const WithStatus: Story = {
  args: {
    ...Default.args,
    title: 'Order Status',
    status: 'Processing',
  },
}

export const LongTitle: Story = {
  args: {
    title: 'This is a very long title that might cause layout issues and accessibility problems',
  },
}

export const EmptyTitle: Story = {
  args: {
    title: '',
  },
}

export const WithImageAndBackButton: Story = {
  args: {
    ...WithImage.args,
    showBackButton: true,
    onBackClick: () => console.log('Back clicked'),
  },
}

export const WithImageAndStatus: Story = {
  args: {
    ...WithImage.args,
    status: 'Featured',
  },
}

export const WithBackButtonAndStatus: Story = {
  args: {
    ...WithBackButton.args,
    status: 'New',
  },
}

export const FullFeatured: Story = {
  args: {
    ...WithImage.args,
    showBackButton: true,
    status: 'Premium',
    onBackClick: () => console.log('Back clicked'),
  },
}

export const SpecialCharacters: Story = {
  args: {
    title: 'Menu & Specials 🍕 🍔 🍟',
  },
}

export const NumbersOnly: Story = {
  args: {
    title: '12345',
  },
}

export const WithLongStatus: Story = {
  args: {
    ...Default.args,
    title: 'Order Tracking',
    status: 'Your order is being prepared and will be ready in approximately 15-20 minutes',
  },
}
