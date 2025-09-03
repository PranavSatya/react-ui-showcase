import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { InputField } from './InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    helperText: 'We\'ll never share your email with anyone else.',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Full Name',
    value: 'John Doe',
    placeholder: 'Enter your full name',
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    showPasswordToggle: true,
    required: true,
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email',
    invalid: true,
    errorMessage: 'Please enter a valid email address',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Read Only Field',
    value: 'This field is disabled',
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    label: 'Processing...',
    placeholder: 'Please wait...',
    loading: true,
  },
};

export const Clearable: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search products...',
    value: 'laptop',
    clearable: true,
  },
};

export const Small: Story = {
  args: {
    label: 'Username',
    size: 'sm',
    placeholder: 'Enter username',
  },
};

export const Large: Story = {
  args: {
    label: 'Company Name',
    size: 'lg',
    placeholder: 'Enter company name',
  },
};

export const Filled: Story = {
  args: {
    label: 'Search',
    variant: 'filled',
    placeholder: 'Search products...',
  },
};

export const Ghost: Story = {
  args: {
    label: 'Notes',
    variant: 'ghost',
    placeholder: 'Add notes...',
  },
};

export const Required: Story = {
  args: {
    label: 'Required Field',
    placeholder: 'This field is required',
    required: true,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    placeholder: 'Choose a username',
    helperText: 'Username must be at least 3 characters long',
  },
};
