# AI Workbench Frontend Implementation Plan

## Project Overview

Building an AI-powered workspace application using React 19, Vite, ShadCN, and Tailwind v4. The application features a dashboard-style interface with sidebar navigation, agent management, and task execution capabilities.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **UI Library**: ShadCN/UI with Radix components
- **Styling**: Tailwind CSS v4
- **State Management**: React Query, React Hook Form
- **Testing**: Vitest, React Testing Library, MSW
- **Routing**: React Router DOM v7

## Page-by-Page Implementation Plan

### 1. Layout & Common Components

#### Core Layout Components

- **`src/components/layout/AppLayout.tsx`**
    - Main application wrapper with sidebar and header
    - Theme provider integration
    - Mobile-responsive design

- **`src/components/layout/Sidebar.tsx`**
    - Navigation menu (Dashboard, App Builder, Agent Builder, etc.)
    - User profile section
    - Collapsible sections (Model Hub, Security & Monitoring, etc.)
    - Community links

- **`src/components/layout/Header.tsx`**
    - Top navigation bar with workspace selector
    - User menu and notifications
    - Help and documentation links

#### Reusable Components

- **`src/components/common/SkillCard.tsx`** - Skills counter display
- **`src/components/common/WelcomeCard.tsx`** - Welcome message with video tutorial
- **`src/components/common/AgentCard.tsx`** - Agent list item component
- **`src/components/common/StatusBadge.tsx`** - Status indicators

### 2. Dashboard Page (`/`)

#### Components

- **`src/pages/Dashboard.tsx`**
    - Main dashboard layout
    - Skills and counting display (1256)
    - Welcome section with tutorial video
    - Recently worked on agents list

#### Features

- Skills counter with real-time updates
- Quick actions (Attach, Browse Guidelines, Send)
- Recent agents list with last updated timestamps
- App/Agent creation shortcuts

#### API Endpoints

- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/agents/recent` - Recently worked agents
- `GET /api/user/skills` - User skills count

### 3. Agent Builder Page (`/agent-builder`)

#### Components

- **`src/pages/AgentBuilder.tsx`**
    - Agent creation and editing interface
    - Form with agent configuration
    - Preview and testing area

- **`src/components/agent/AgentForm.tsx`**
    - Agent configuration form
    - Name, description, capabilities settings
    - Guidelines and instructions input

- **`src/components/agent/AgentPreview.tsx`**
    - Live preview of agent behavior
    - Test conversation interface

#### Features

- Agent configuration with form validation
- Real-time preview and testing
- Save/update agent functionality
- Template selection for common agent types

#### API Endpoints

- `GET /api/agents` - List all agents
- `POST /api/agents` - Create new agent
- `PUT /api/agents/:id` - Update agent
- `DELETE /api/agents/:id` - Delete agent
- `GET /api/agents/templates` - Agent templates

### 4. App Builder Page (`/app-builder`)

#### Components

- **`src/pages/AppBuilder.tsx`**
    - Application creation interface
    - Workflow designer
    - Component library

- **`src/components/app/WorkflowDesigner.tsx`**
    - Visual workflow creation
    - Drag-and-drop interface
    - Connection management between nodes

#### Features

- Visual workflow creation
- Pre-built component library
- App configuration and settings
- Testing and deployment options

#### API Endpoints

- `GET /api/apps` - List applications
- `POST /api/apps` - Create application
- `PUT /api/apps/:id` - Update application
- `GET /api/apps/components` - Available components

### 5. Sales Library Page (`/sales-library`)

#### Components

- **`src/pages/SalesLibrary.tsx`**
    - Resource management interface
    - File upload and organization
    - Search and filtering

- **`src/components/sales/ResourceGrid.tsx`**
    - Grid view of sales resources
    - File preview capabilities
    - Category filtering

#### Features

- File upload and management
- Search and categorization
- Resource sharing and permissions
- Integration with agents

#### API Endpoints

- `GET /api/sales/resources` - List resources
- `POST /api/sales/resources` - Upload resource
- `DELETE /api/sales/resources/:id` - Delete resource

### 6. RAG (Retrieval-Augmented Generation) Page (`/rag`)

#### Components

- **`src/pages/RAG.tsx`**
    - Knowledge base management
    - Document processing interface
    - Vector database configuration

- **`src/components/rag/DocumentProcessor.tsx`**
    - Document upload and processing
    - Chunking and embedding configuration
    - Processing status display

#### Features

- Document ingestion and processing
- Vector database management
- Search and retrieval testing
- Knowledge base organization

#### API Endpoints

- `GET /api/rag/documents` - List documents
- `POST /api/rag/documents` - Upload document
- `GET /api/rag/search` - Search knowledge base

## Common Utils & Services

### Utils (`src/utils/`)

- **`formatters.ts`** - Date, number, text formatting utilities
- **`validators.ts`** - Form validation schemas using Zod
- **`storage.ts`** - Local storage management
- **`api-helpers.ts`** - API request/response helpers

### Services (`src/services/`)

- **`agents.ts`** - Agent-related API calls
- **`dashboard.ts`** - Dashboard data fetching
- **`apps.ts`** - Application management APIs
- **`files.ts`** - File upload/download handling
- **`websocket.ts`** - Real-time updates via WebSocket

### Hooks (`src/hooks/`)

- **`useAgents.ts`** - Agent data management
- **`useDashboard.ts`** - Dashboard state management
- **`useFileUpload.ts`** - File upload functionality
- **`useWebSocket.ts`** - WebSocket connection management

### Types (`src/types/`)

- **`agent.ts`** - Agent-related type definitions
- **`app.ts`** - Application type definitions
- **`dashboard.ts`** - Dashboard data types
- **`common.ts`** - Shared type definitions

## Testing Strategy

### Framework & Tools

- **Unit/Component Tests**: Vitest + React Testing Library
- **API Mocking**: MSW (Mock Service Worker)
- **Test Environment**: Happy DOM/jsdom
- **Coverage**: Vitest coverage (v8)

### Test Organization

```
src/
├── __tests__/
│   ├── components/
│   │   ├── layout/
│   │   ├── common/
│   │   └── pages/
│   ├── hooks/
│   ├── services/
│   └── utils/
├── test/
│   ├── setup.ts (existing)
│   ├── test-utils.tsx
│   ├── mocks/
│   │   ├── handlers.ts
│   │   ├── server.ts
│   │   └── data.ts
│   └── fixtures/
└── vitest.config.ts (existing)
```

### Test Files Naming Convention

- Component tests: `ComponentName.test.tsx`
- Hook tests: `useHookName.test.ts`
- Service tests: `serviceName.test.ts`
- Utility tests: `utilityName.test.ts`

### Key Test Cases

#### Component Tests

- **Dashboard.test.tsx**
    - Renders skills counter correctly
    - Displays recent agents list
    - Handles loading and error states
    - Navigation interactions

- **AgentBuilder.test.tsx**
    - Form validation (required fields, format validation)
    - Agent creation/update flows
    - Preview functionality
    - Error handling for API failures

- **Sidebar.test.tsx**
    - Navigation menu interactions
    - Active route highlighting
    - Mobile responsive behavior
    - User profile display

#### Hook Tests

- **useAgents.test.ts**
    - Data fetching and caching
    - Create/update/delete operations
    - Error state management
    - Loading state handling

- **useFileUpload.test.ts**
    - File upload progress tracking
    - Error handling for invalid files
    - Success callback execution
    - Upload cancellation

#### Service Tests

- **agents.test.ts**
    - API request formatting
    - Response data transformation
    - Error response handling
    - Authentication header inclusion

### Test Utilities (`src/test/test-utils.tsx`)

```typescript
// Custom render with providers
export const renderWithProviders = (ui, options) => {
  return render(ui, {
    wrapper: ({ children }) => (
      <QueryClient>
        <ThemeProvider>
          <BrowserRouter>
            {children}
          </BrowserRouter>
        </ThemeProvider>
      </QueryClient>
    ),
    ...options,
  });
};

// Mock data generators
export const createMockAgent = (overrides) => ({ ... });
export const createMockUser = (overrides) => ({ ... });
```

### MSW Setup (`src/test/mocks/`)

- **handlers.ts** - API route handlers
- **server.ts** - MSW server configuration
- **data.ts** - Mock data generators

### Form Validation Tests

- Required field validation
- Email format validation
- File type/size validation
- Custom validation rules
- Real-time validation feedback

### State Transition Tests

- Loading → Success states
- Loading → Error states
- Retry mechanisms
- Optimistic updates

### Error Handling Tests

- Network errors
- 404/500 server errors
- Validation errors
- User-friendly error messages

### Example Test Patterns

#### Component Test Pattern

```typescript
describe('AgentCard', () => {
  it('should display agent information correctly', () => {
    const mockAgent = createMockAgent();
    renderWithProviders(<AgentCard agent={mockAgent} />);

    expect(screen.getByText(mockAgent.name)).toBeInTheDocument();
    expect(screen.getByText(mockAgent.lastUpdated)).toBeInTheDocument();
  });

  it('should handle click events', async () => {
    const onClickMock = vi.fn();
    const mockAgent = createMockAgent();

    renderWithProviders(<AgentCard agent={mockAgent} onClick={onClickMock} />);

    await userEvent.click(screen.getByRole('button'));
    expect(onClickMock).toHaveBeenCalledWith(mockAgent.id);
  });
});
```

#### Hook Test Pattern

```typescript
describe('useAgents', () => {
    it('should fetch agents on mount', async () => {
        const { result } = renderHook(() => useAgents(), {
            wrapper: QueryClientWrapper
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true);
        });

        expect(result.current.data).toHaveLength(3);
    });
});
```

### Coverage Targets

- **Overall**: 80% minimum
- **Components**: 85% minimum
- **Services/Utils**: 90% minimum
- **Critical paths**: 95% minimum

## Implementation Phases

### Phase 1: Foundation (Week 1-2)

- Set up routing with React Router DOM
- Implement layout components (Sidebar, Header, AppLayout)
- Create base Dashboard page with mock data
- Establish testing framework and basic tests

### Phase 2: Core Features (Week 3-4)

- Implement Agent Builder with form handling
- Add App Builder basic structure
- Create reusable components library
- API integration with React Query

### Phase 3: Advanced Features (Week 5-6)

- Complete RAG implementation
- Sales Library functionality
- Real-time updates with WebSocket
- Comprehensive error handling

### Phase 4: Polish & Testing (Week 7-8)

- Complete test suite implementation
- Performance optimization
- Mobile responsiveness
- Accessibility improvements
- Documentation and deployment prep

## Development Standards

### Code Quality

- TypeScript strict mode
- ESLint + Prettier configuration
- Consistent naming conventions
- Component composition patterns

### Performance

- Lazy loading for routes
- React.memo for expensive components
- Virtualization for long lists
- Optimistic updates where appropriate

### Accessibility

- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance
- Screen reader compatibility

This plan provides a structured approach to building the AI Workbench application with comprehensive testing coverage and maintainable code architecture.
