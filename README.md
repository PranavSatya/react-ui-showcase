# React Component Library

A modern React component library built with TypeScript, TailwindCSS, and Storybook.

## 🚀 Features

- **InputField Component**: Flexible input component with validation states, variants, and sizes
- **DataTable Component**: Feature-rich data table with sorting, selection, and loading states
- **TypeScript**: Full type safety and IntelliSense support
- **TailwindCSS**: Modern, utility-first CSS framework
- **Storybook**: Interactive component documentation and testing
- **Responsive Design**: Mobile-first approach
- **Accessibility**: ARIA labels and keyboard navigation support

## 🛠️ Tech Stack

- React 19
- TypeScript
- TailwindCSS
- Storybook
- Heroicons

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd react-component-library
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open Storybook:
```bash
npm run storybook
```

## 🎯 Components

### InputField

A flexible input component with multiple variants, sizes, and states.

#### Props

```typescript
interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password' | 'email' | 'number';
  clearable?: boolean;
  showPasswordToggle?: boolean;
  loading?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
}
```

#### Features

- **Variants**: filled, outlined, ghost
- **Sizes**: small, medium, large
- **States**: disabled, invalid, loading
- **Optional**: clear button, password toggle
- **Accessibility**: ARIA labels and descriptions

#### Usage

```tsx
import { InputField } from './components/InputField';

<InputField
  label="Email Address"
  placeholder="Enter your email"
  type="email"
  required
  helperText="We'll never share your email"
/>
```

### DataTable

A feature-rich data table component with sorting, selection, and loading states.

#### Props

```typescript
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  emptyText?: string;
  className?: string;
}

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  render?: (value: any, record: T) => React.ReactNode;
  width?: string;
}
```

#### Features

- **Sorting**: Click column headers to sort data
- **Selection**: Single and multiple row selection
- **Loading State**: Skeleton loading animation
- **Empty State**: Customizable empty state message
- **Custom Rendering**: Render custom cell content
- **Responsive**: Horizontal scrolling on small screens

#### Usage

```tsx
import { DataTable, Column } from './components/DataTable';

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
];

<DataTable
  data={users}
  columns={columns}
  selectable
  onRowSelect={setSelectedUsers}
/>
```

## 🎨 Styling

The components use TailwindCSS for styling with a consistent design system:

- **Colors**: Gray scale with blue accents
- **Spacing**: Consistent spacing scale (4, 8, 12, 16, 20, 24, 32, 48, 64)
- **Typography**: Responsive font sizes and weights
- **Shadows**: Subtle shadows for depth
- **Transitions**: Smooth hover and focus transitions

## 📱 Responsive Design

All components are built with a mobile-first approach:

- **Grid Layouts**: Responsive grid systems
- **Flexible Sizing**: Adaptive component sizes
- **Touch Friendly**: Appropriate touch targets
- **Breakpoints**: Standard TailwindCSS breakpoints

## ♿ Accessibility

Components include comprehensive accessibility features:

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Visible focus indicators
- **Semantic HTML**: Proper HTML structure
- **Color Contrast**: WCAG compliant color combinations

## 🧪 Testing

Run tests with:

```bash
npm test
```

## 📚 Storybook

Storybook provides interactive documentation for all components:

```bash
npm run storybook
```

Features:
- Interactive component playground
- Props documentation
- Visual testing
- Component variants
- Accessibility testing

## 🚀 Deployment

Build for production:

```bash
npm run build
```

Deploy Storybook:

```bash
npm run build-storybook
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- TailwindCSS for the utility-first CSS approach
- Storybook for component documentation
- Heroicons for beautiful icons
