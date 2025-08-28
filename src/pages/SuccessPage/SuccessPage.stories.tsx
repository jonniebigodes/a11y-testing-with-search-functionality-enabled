import { Meta, StoryObj } from '@storybook/react'

import { SuccessPage } from './SuccessPage'

const meta = {
  title: 'Pages/SuccessPage',
  component: SuccessPage,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SuccessPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 2,
              name: 'Fries',
              description: 'Fried french fries',
              price: 2.5,
              quantity: 2,
            },
            {
              id: 1,
              name: 'Cheeseburger',
              description: 'Nice grilled burger with cheese',
              price: 8.5,
              quantity: 1,
            },
          ],
        },
      },
    },
  },
}

export const EmptyOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [],
        },
      },
    },
  },
}

export const LargeOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Cheeseburger',
              description: 'Nice grilled burger with cheese',
              price: 8.5,
              quantity: 3,
            },
            {
              id: 2,
              name: 'Fries',
              description: 'Fried french fries',
              price: 2.5,
              quantity: 4,
            },
            {
              id: 3,
              name: 'Chicken Wings',
              description: 'Spicy buffalo wings',
              price: 12.0,
              quantity: 2,
            },
            {
              id: 4,
              name: 'Caesar Salad',
              description: 'Fresh romaine lettuce with caesar dressing',
              price: 9.5,
              quantity: 1,
            },
            {
              id: 5,
              name: 'Milkshake',
              description: 'Vanilla milkshake with whipped cream',
              price: 4.5,
              quantity: 2,
            },
          ],
        },
      },
    },
  },
}

export const SingleItemOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Cheeseburger',
              description: 'Nice grilled burger with cheese',
              price: 8.5,
              quantity: 1,
            },
          ],
        },
      },
    },
  },
}

export const HighValueOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Premium Steak',
              description: 'Wagyu beef steak with truffle sauce',
              price: 45.0,
              quantity: 2,
            },
            {
              id: 2,
              name: 'Lobster Tail',
              description: 'Fresh Maine lobster tail',
              price: 32.0,
              quantity: 1,
            },
            {
              id: 3,
              name: 'Champagne',
              description: 'Dom Pérignon vintage champagne',
              price: 180.0,
              quantity: 1,
            },
          ],
        },
      },
    },
  },
}

export const VegetarianOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Veggie Burger',
              description: 'Plant-based burger with avocado',
              price: 11.5,
              quantity: 1,
            },
            {
              id: 2,
              name: 'Sweet Potato Fries',
              description: 'Baked sweet potato fries',
              price: 3.5,
              quantity: 2,
            },
            {
              id: 3,
              name: 'Green Smoothie',
              description: 'Kale, spinach, and banana smoothie',
              price: 6.0,
              quantity: 1,
            },
          ],
        },
      },
    },
  },
}

export const DessertOnlyOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Chocolate Cake',
              description: 'Rich chocolate layer cake',
              price: 7.5,
              quantity: 1,
            },
            {
              id: 2,
              name: 'Ice Cream Sundae',
              description: 'Vanilla ice cream with hot fudge',
              price: 5.5,
              quantity: 2,
            },
            {
              id: 3,
              name: 'Tiramisu',
              description: 'Classic Italian coffee-flavored dessert',
              price: 8.0,
              quantity: 1,
            },
          ],
        },
      },
    },
  },
}

export const BeverageOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Coffee',
              description: 'Freshly brewed Colombian coffee',
              price: 3.5,
              quantity: 3,
            },
            {
              id: 2,
              name: 'Orange Juice',
              description: 'Fresh squeezed orange juice',
              price: 4.0,
              quantity: 2,
            },
            {
              id: 3,
              name: 'Sparkling Water',
              description: 'Premium sparkling mineral water',
              price: 2.5,
              quantity: 4,
            },
          ],
        },
      },
    },
  },
}

export const FamilyOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Kids Burger',
              description: 'Small burger with fries and toy',
              price: 6.5,
              quantity: 2,
            },
            {
              id: 2,
              name: 'Chicken Nuggets',
              description: 'Breaded chicken nuggets with dipping sauce',
              price: 5.5,
              quantity: 2,
            },
            {
              id: 3,
              name: 'Adult Burger',
              description: 'Full-size burger with premium toppings',
              price: 12.0,
              quantity: 2,
            },
            {
              id: 4,
              name: 'Family Size Fries',
              description: 'Large portion of crispy fries',
              price: 4.5,
              quantity: 1,
            },
          ],
        },
      },
    },
  },
}

export const QuickSnackOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Popcorn',
              description: 'Buttered movie theater popcorn',
              price: 3.0,
              quantity: 1,
            },
            {
              id: 2,
              name: 'Nachos',
              description: 'Tortilla chips with cheese and jalapeños',
              price: 4.5,
              quantity: 1,
            },
          ],
        },
      },
    },
  },
}

export const LateNightOrder: Story = {
  parameters: {
    store: {
      initialState: {
        order: {
          items: [
            {
              id: 1,
              name: 'Pizza Slice',
              description: 'Large pepperoni pizza slice',
              price: 4.0,
              quantity: 3,
            },
            {
              id: 2,
              name: 'Energy Drink',
              description: 'High caffeine energy drink',
              price: 3.5,
              quantity: 2,
            },
            {
              id: 3,
              name: 'Chocolate Bar',
              description: 'Dark chocolate with almonds',
              price: 2.0,
              quantity: 1,
            },
          ],
        },
      },
    },
  },
}
