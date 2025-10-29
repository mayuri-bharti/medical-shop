# Contributing to Medical Shop

Thank you for your interest in contributing to the Medical Shop project! This document provides guidelines and workflows for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Branch Strategy](#branch-strategy)
- [Commit Message Format](#commit-message-format)
- [Development Workflow](#development-workflow)
- [Pull Request Process](#pull-request-process)
- [Code Standards](#code-standards)

## 📝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the project
- Show empathy towards others

## 🚀 Getting Started

1. **Fork the repository**
2. **Clone your fork:**
   ```bash
   git clone https://github.com/your-username/medical-shop.git
   cd medical-shop
   ```
3. **Add upstream remote:**
   ```bash
   git remote add upstream https://github.com/original-owner/medical-shop.git
   ```
4. **Create a development branch:**
   ```bash
   git checkout -b develop
   ```

## 🌿 Branch Strategy

We use **Git Flow** with the following branches:

### Main Branches

- **`main`** - Production-ready code
  - Always stable and deployable
  - Protected branch (requires PR review)
  - Only merged from `develop` or `hotfix/*`
  
- **`develop`** - Development integration branch
  - Latest development changes
  - Merged from feature/fix/hotfix branches
  - Merged to `main` for releases

### Supporting Branches

- **`feature/<name>`** - New features
  - Branch from: `develop`
  - Merge to: `develop`
  - Example: `feature/admin-dashboard`
  
- **`fix/<name>`** - Bug fixes
  - Branch from: `develop`
  - Merge to: `develop`
  - Example: `fix/otp-rate-limit`
  
- **`hotfix/<name>`** - Critical production fixes
  - Branch from: `main`
  - Merge to: `main` and `develop`
  - Example: `hotfix/security-patch`

### Branch Naming Conventions

- Use lowercase letters
- Separate words with hyphens (`-`)
- Be descriptive and concise
- Prefix with type (`feature/`, `fix/`, `hotfix/`)

**Good examples:**
- `feature/phone-otp-authentication`
- `feature/admin-product-management`
- `fix/payment-gateway-error`
- `fix/cart-quantity-validation`
- `hotfix/jwt-expiration`

**Bad examples:**
- `new-feature` (missing prefix)
- `Feature/admin-dashboard` (uppercase)
- `fix-bug` (not descriptive)
- `123-fix` (starts with hunbers)

## 💬 Commit Message Format

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(auth): add OTP verification` |
| `fix` | Bug fix | `fix(api): correct error handling` |
| `docs` | Documentation | `docs(readme): update setup instructions` |
| `style` | Code style (formatting) | `style(components): format code` |
| `refactor` | Code refactoring | `refactor(utils): simplify helper functions` |
| `test` | Adding tests | `test(auth): add OTP tests` |
| `chore` | Build process, dependencies | `chore(docker): update Dockerfile` |
| `perf` | Performance improvement | `perf(db): optimize queries` |
| `ci` | CI/CD changes | `ci(github): add workflows` |

### Scope

The scope is optional and should be the area of code affected:

- `auth` - Authentication related
- `frontend` - Frontend components/pages
- `backend` - Backend API/routes
- `db` - Database/models
- `docker` - Docker configuration
- `api` - API endpoints
- `ui` - UI components
- `config` - Configuration files

### Examples

#### Feature Commits

```bash
feat(auth): add OTP send/verify endpoints
feat(auth): implement JWT token refresh mechanism
feat(frontend): add Login and VerifyOtp pages
feat(frontend): add AdminProducts CRUD UI
feat(db): add Mongoose models and seed script
feat(api): add admin product management routes
feat(products): add search and filter functionality
feat(cart): implement add to cart functionality
```

#### Fix Commits

```bash
fix(otp): fix OTP rate-limit bug
fix(auth): correct JWT token expiration
fix(frontend): resolve CORS errors
fix(api): handle null user gracefully
fix(db): correct MongoDB connection string
fix(prescription): fix file upload validation
```

#### Test Commits

```bash
test(auth): add auth tests with jest
test(frontend): add Login component tests
test(api): add product endpoint tests
test(e2e): add user flow tests
```

#### Chore Commits

```bash
chore(docker): add docker-compose for mongo & services
chore(deps): update dependencies to latest
chore(config): update environment variables
chore(ci): configure GitHub Actions workflow
chore(docs): add contributing guidelines
```

#### Documentation Commits

```bash
docs(readme): update installation instructions
docs(api): add API endpoint documentation
docs(security): add security best practices
docs(deploy): add deployment guide
```

#### Refactor Commits

```bash
refactor(utils): extract validation helpers
refactor(components): simplify Login component
refactor(api): improve error handling
refactor(db): optimize database queries
```

#### Performance Commits

```bash
perf(api): optimize product listing query
perf(frontend): lazy load heavy components
perf(db): add database indexes
```

### Commit Message Guidelines

1. **Subject line:**
   - Use imperative mood ("add" not "added" or "adds")
   - First letter lowercase
   - No influential at the end
   - Max 50-72 characters
   
2. **Body (optional):**
   - Explain what and why, not how
   - Separate from subject with blank line
   - Wrap at 72 characters
   
3. **Footer (optional):**
   - Reference issues: `Closes #123`
   - Breaking changes: `BREAKING CHANGE: description`

**Good commit:**
```bash
feat(auth): add OTP verification endpoint

Implement OTP generation and verification with rate limiting.
Uses bcrypt for secure hashing and supports Twilio/MSG91 SMS.

Closes #42
```

**Bad commit:**
```bash
added otp stuff  # Too vague, missing type
fix: bug # Not descriptive
feat: new feature # Missing scope
```

## 🔄 Development Workflow

### Starting a New Feature

1. **Update your local repository:**
   ```bash
   git checkout develop
   git pull upstream develop
   ```

2. **Create feature branch:**
   ```bash
   git checkout -b feature/add-search-functionality
   ```

3. **Make changes and commit:**
   ```bash
   # Make your changes
   git add .
   git commit -m "feat(search): add product search functionality"
   ```

4. **Push to your fork:**
   ```bash
   git push origin feature/add-search-functionality
   ```

5. **Create Pull Request:**
   - Open PR to `develop` branch
   - Fill out PR template
   - Wait for review

### Fixing a Bug

1. **Create fix branch:**
   ```bash
   git checkout develop
   git pull upstream develop
   git checkout -b fix/correct-error-handling
   ```

2. **Make and commit fix:**
   ```bash
   # Fix the bug
   git add .
   git commit -m "fix(api): correct error handling in auth endpoints"
   ```

3. **Create Pull Request:**
   ```bash
   git push origin fix/correct-error-handling
   # Open PR to develop branch
   ```

### Hotfix (Critical Production Fix)

1. **Create hotfix branch from main:**
   ```bash
   git checkout main
   git pull upstream main
   git checkout -b hotfix/security-patch
   ```

2. **Fix and commit:**
   ```bash
   # Apply critical fix
   git add .
   git commit -m "hotfix(auth): patch JWT vulnerability"
   ```

3. **Merge to main and develop:**
   ```bash
   # Merge to main
   git checkout main
   git merge hotfix/security-patch
   git push upstream main
   
   # Merge to develop
   git checkout develop
   git merge hotfix/security-patch
   git push upstream develop
   ```

## 🔀 Pull Request Process

1. **Before submitting:**
   - [ ] Code follows style guidelines
   - [ ] All tests pass
   - [ ] Documentation updated if needed
   - [ ] Commit messages follow conventions

2. **PR Title:**
   - Use conventional commit format
   - Example: `feat(auth): add phone OTP authentication`

3. **PR Description Template:**
   ```markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Testing
   How was this tested?

   ## Checklist
   - [ ] Tests added/updated
   - [ ] Documentation updated
   - [ ] No breaking changes
   ```

4. **Review Process:**
   - At least one approval required
   - Address review comments
   - Keep PR focused and small
   - Update PR if requested

5. **After Approval:**
   - Squash commits if requested
   - Wait for CI to pass
   - Merge to target branch

## 📏 Code Standards

### General

- Follow existing code style
- Write self-documenting code
- Add comments for complex logic
- Keep functions small and focused
- Remove console.logs before committing

### JavaScript/TypeScript

- Use ES6+ features
- Prefer `const` over `let`
- Use arrow functions consistently
- Use async/await for promises
- Handle errors appropriately

### React

- Use functional components
- Use hooks appropriately
- Extract reusable components
- Keep components small
- Use proper prop types

### Backend

- Use async/await
- Validate all inputs
- Handle errors gracefully
- Return consistent response format
- Document API endpoints

### Testing

- Write tests for new features
- Maintain existing tests
- Aim for high coverage
- Test edge cases
- Mock external dependencies

## 🧪 Running Tests

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

### All Tests

```bash
npm test  # If configured at root
```

## 📚 Resources

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Flow](https://nvie.com/posts/a-successful-git-branching-model/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [Code Review Guidelines](https://google.github.io/eng-practices/review/)

## 🙋 Questions?

If you have questions:
- Open an issue
- Check existing documentation
- Ask in discussions
- Contact maintainers

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.






