import React, { useState } from 'react';
import { InputField } from './components/InputField';
import { DataTable, Column } from './components/DataTable';
import './App.css';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

const mockUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', lastLogin: '2024-01-15' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active', lastLogin: '2024-01-14' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'inactive', lastLogin: '2024-01-10' },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'Manager', status: 'active', lastLogin: '2024-01-13' },
];

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
  { 
    key: 'status', 
    title: 'Status', 
    dataIndex: 'status', 
    sortable: true,
    render: (value: string) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        {value}
      </span>
    )
  },
  { key: 'lastLogin', title: 'Last Login', dataIndex: 'lastLogin', sortable: true },
];

function App() {
  const [inputValue, setInputValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [usernameValue, setUsernameValue] = useState('');
  const [companyValue, setCompanyValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [notesValue, setNotesValue] = useState('');
  const [emailValue, setEmailValue] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            React Component Library
          </h1>
          <p className="text-xl text-gray-600">
            Built with React, TypeScript, and TailwindCSS
          </p>
        </header>

        {/* InputField Examples */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">InputField Component</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Basic Input */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Basic Input</h3>
              <InputField
                label="Full Name"
                placeholder="Enter your full name"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                helperText="This is your display name"
                id="basic-input"
              />
            </div>

            {/* Password Input */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Password Input</h3>
              <InputField
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={passwordValue}
                onChange={(e) => setPasswordValue(e.target.value)}
                showPasswordToggle
                required
                id="password-input"
              />
            </div>

            {/* Error State */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Error State</h3>
              <InputField
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={emailValue}
                onChange={(e) => setEmailValue(e.target.value)}
                invalid
                errorMessage="Please enter a valid email address"
                id="error-input"
              />
            </div>

            {/* Different Sizes */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Small Size</h3>
              <InputField
                label="Username"
                size="sm"
                placeholder="Enter username"
                value={usernameValue}
                onChange={(e) => setUsernameValue(e.target.value)}
                id="small-input"
              />
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Large Size</h3>
              <InputField
                label="Company Name"
                size="lg"
                placeholder="Enter company name"
                value={companyValue}
                onChange={(e) => setCompanyValue(e.target.value)}
                id="large-input"
              />
            </div>

            {/* Different Variants */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Filled Variant</h3>
              <InputField
                label="Search"
                variant="filled"
                placeholder="Search products..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                clearable
                id="filled-input"
              />
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Ghost Variant</h3>
              <InputField
                label="Notes"
                variant="ghost"
                placeholder="Add notes..."
                value={notesValue}
                onChange={(e) => setNotesValue(e.target.value)}
                id="ghost-input"
              />
            </div>

            {/* Loading State */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Loading State</h3>
              <InputField
                label="Processing..."
                loading
                placeholder="Please wait..."
                id="loading-input"
              />
            </div>

            {/* Disabled State */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Disabled State</h3>
              <InputField
                label="Read Only"
                disabled
                value="This field is disabled"
                id="disabled-input"
              />
            </div>
          </div>
        </section>

        {/* DataTable Examples */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">DataTable Component</h2>
          
          <div className="space-y-8">
            {/* Basic Table */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Basic Table with Sorting</h3>
              <DataTable
                data={mockUsers}
                columns={columns}
                className="bg-white rounded-lg shadow"
              />
            </div>

            {/* Selectable Table */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Selectable Table</h3>
              <DataTable
                data={mockUsers}
                columns={columns}
                selectable
                onRowSelect={setSelectedUsers}
                className="bg-white rounded-lg shadow"
              />
              {selectedUsers.length > 0 && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-800">
                    Selected: {selectedUsers.map(u => u.name).join(', ')}
                  </p>
                </div>
              )}
            </div>

            {/* Loading State */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Loading State</h3>
              <DataTable
                data={[]}
                columns={columns}
                loading
                className="bg-white rounded-lg shadow"
              />
            </div>

            {/* Empty State */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Empty State</h3>
              <DataTable
                data={[]}
                columns={columns}
                emptyText="No users found"
                className="bg-white rounded-lg shadow"
              />
            </div>
          </div>
        </section>

        <footer className="text-center text-gray-500 mt-16">
          <p>Built with ❤️ using React, TypeScript, and TailwindCSS</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
