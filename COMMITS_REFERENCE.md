# Commit Message Quick Reference

Quick reference for writing conventional commit messages.

## Format

```
<type>(<scope>): <description>

[optional body]
```

## Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code formatting
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Build/config changes
- `perf`: Performance improvement
- `ci`: CI/CD changes

## Scope Examples

- `auth` - Authentication
- `frontend` - Frontend code
- `backend` - Backend code
- `db` - Database
- `docker` - Docker config
- `api` - API endpoints
- `ui` - UI components

## Real Examples

```bash
# Features
feat(auth): add OTP send/verify endpoints
feat(frontend): add Login and VerifyOtp pages
feat(db): add Mongoose models and seed
feat(api): add admin product management routes

# Fixes
fix(otp): fix OTP rate-limit bug
fix(auth): correct JWT expiration handling
fix(api): handle null values gracefully

# Tests
test(auth): add auth tests with jest
test(frontend): add Login component tests

# Chores
chore(docker): add docker-compose for mongo & services
chore(deps): update dependencies
chore(config): update environment variables

# Documentation
docs(readme): update setup instructions
docs(api): add endpoint documentation

# Refactoring
refactor(utils): extract validation helpers
refactor(components): simplify structure

# Performance
perf(api): optimize database queries
perf(frontend): lazy load components
```

## Common Mistakes

❌ `added new feature`  
✅ `feat(frontend): add product search`

❌ `fix bug`  
✅ `fix(api): correct error handling`

❌ `update readme`  
✅ `docs(readme): update installation steps`

❌ `refactor code`  
✅ `refactor(utils): extract helpers`






