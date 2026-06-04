import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../../../../apps/Bajaj/src/components/Button';
import React from 'react';

// 1. Setup the metadata for the component
const meta: Meta<typeof Button> = {
  title: 'Bajaj Button',
  component: Button,
  tags: ['autodocs'], // Automatically generates documentation page
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger'],
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    isLoading: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {
    children: 'Click Me',
    variant: 'primary',
    size: 'md',
    isLoading: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// 2. Define individual stories (variations)

// Default / Primary state
export const Primary: Story = {};

// Secondary variant
export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
};

// Danger variant
export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Delete Item',
  },
};

// Loading state
export const Loading: Story = {
  args: {
    isLoading: true,
    children: 'Saving...',
  },
};

// With Icons
export const WithLeftIcon: Story = {
  args: {
    leftIcon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    ),
    children: 'Add Item',
  },
};
