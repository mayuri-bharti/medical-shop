# Testing Guide

This document describes the testing setup for the Medical Shop application.

## Overview

The application includes comprehensive tests for both backend and frontend:
- **Backend**: Jest + Supertest for API testing
- **Frontend**: Vitest + React Testing Library for component testing
- **CI/CD**: GitHub Actions workflow for automated testing

## Backend Tests

### Setup
```bash
cd backend
npm install
npm test
```

### Test Files
- `backend/tests/auth.test.js` - Authentication flow tests
- `backend/jest.config.js` - Jest configuration
- `backend/tests/setup.js` - Test environment setup

### Test Coverage
Backend tests cover:
- OTP generation and sending
- OTP verification with error cases
- Rate limiting
- Token generation and refresh
- User authentication
- API error handling

### Key Features
- Mocked OTP provider (no actual SMS sent)
- Separate test database
- Automatic cleanup between tests
- Rate limiting verification

## Frontend Tests

### Setup
```bash
cd frontend
npm install
npm test
```

### Test Files
- `frontend/src/tests/Login.test.jsx` - Login component tests
- `frontend/src/tests/VerifyOtp.test.jsx` - OTP verification tests
- `frontend/vitest.config.js` - Vitest configuration
- `frontend/src/tests/setup.js` - Test environment setup

### Test Coverage
Frontend tests cover:
- Component rendering
- User interactions (form inputs, button clicks)
- API integration
- Error handling and validation
- Navigation flows
- Loading states

### Key Features
- Mocked API calls
- Mocked React Router navigation
- Mocked toast notifications
- DOM interaction testing with user-event

## Running Tests

### Backend
```bash
# Run all tests
npm test

# Run in watch mode
npm run test:watch

# Run with coverage
npm test -- --coverage
```

### Frontend
```bash
# Run all tests
npm test

# Run in watch mode
npm run test:watch

# Run with UI
npm run test:ui
```

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs:

1. **Backend Tests**
   - Multiple Node.js versions (18.x, 20.x)
   - ESLint validation
   - Unit and integration tests
   - Coverage reporting

2. **Frontend Tests**
   - Multiple Node.js versions (18.x, 20.x)
   - ESLint validation
   - Component tests
   - Coverage reporting

3. **Build Check**
   - Frontend production build
   - Verifies build artifacts

## Test Environment Variables

### Backend
Set in `backend/tests/setup.js`:
```javascript
NODE_ENV=development
MONGO_URL=mongodb://localhost:27017/medical-shop-test
JWT_SECRET=test-jwt-secret-key
OTP_PROVIDER=mock
```

### Frontend
Set in `frontend/src/tests/setup.js`:
- Uses Vitest globals
- jsdom environment for DOM simulation
- Automatic cleanup after each test

## Writing New Tests

### Backend Example
```javascript
const request = require('supertest')
const app = require('../src/index')

describe('My Feature', () => {
  it('should do something', async () => {
    const response = await request(app)
      .post('/api/my-endpoint')
      .send({ data: 'test' })
      .expect(200)

    expect(response.body.success).toBe(true)
  })
})
```

### Frontend Example
```javascript
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'

describe('My Component', () => {
  it('should render', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

## Best Practices

1. **Isolation**: Each test should be independent
2. **Cleanup**: Use beforeEach/afterEach for setup/teardown
3. **Mocking**: Mock external dependencies (API, navigation, etc.)
4. **Assertions**: Use descriptive assertions
5. **Coverage**: Aim for high coverage of critical paths
6. **CI**: Run tests in CI before merging PRs

## Troubleshooting

### Backend Tests Failing
- Ensure MongoDB is running
- Check test database connection
- Verify environment variables are set

### Frontend Tests Failing
- Clear node_modules and reinstall
- Check jsdom is properly configured
- Verify test setup file is loaded

### CI Pipeline Failing
- Check job logs in GitHub Actions
- Verify Node.js version matrix
- Ensure all environment variables are set in workflow

