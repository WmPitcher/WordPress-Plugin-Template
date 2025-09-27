# WordPress Plugin Template

A comprehensive template for WordPress plugin development with built-in development tools, testing, and deployment automation.

## Features

- ✅ **Complete Plugin Structure** - Ready-to-use plugin architecture
- ✅ **Development Tools** - Testing, debugging, and deployment scripts
- ✅ **Cursor Integration** - Optimized for Cursor IDE with extensions
- ✅ **Git Workflow** - Pre-commit hooks and automated testing
- ✅ **GitHub Actions** - Automated packaging and releases
- ✅ **Security Best Practices** - Built-in security patterns
- ✅ **WordPress Standards** - Follows WordPress coding standards

## Quick Start

1. **Clone or Download** this template
2. **Rename** `your-plugin-name.php` to your actual plugin name
3. **Update** all placeholder text (plugin name, author, description)
4. **Configure** your local development environment
5. **Start coding!**

## Project Structure

```
your-plugin/
├── your-plugin-name.php          # Main plugin file
├── includes/                     # Core plugin classes
│   ├── class-admin.php          # Admin functionality
│   └── class-database.php       # Database operations
├── public/                       # Public-facing functionality
│   └── class-public.php         # Public class
├── assets/                       # CSS, JS, images
│   ├── css/                     # Stylesheets
│   └── js/                      # JavaScript files
├── templates/                    # PHP templates
│   ├── admin/                   # Admin templates
│   └── emails/                  # Email templates
├── languages/                    # Translation files
├── .vscode/                      # Cursor/VS Code configuration
├── .github/                      # GitHub Actions workflows
└── Development Tools/            # Testing and deployment scripts
```

## Development Tools

### Testing
- **`test-plugin.php`** - Comprehensive plugin testing suite
- **`debug-quick.php`** - Quick debugging script

### Deployment
- **`deploy-local.bat`** - Deploy to local WordPress
- **`deploy-to-production.bat`** - Create production package
- **`package.json`** - NPM scripts for common tasks

### Git Integration
- **Pre-commit hooks** - Automatic syntax checking
- **GitHub Actions** - Automated testing and releases

## Setup Instructions

### 1. Local Development Environment

1. Install XAMPP or similar local server
2. Update paths in `.vscode/settings.json`
3. Configure WordPress in `C:\xampp\htdocs\wordpress`

### 2. Cursor IDE Setup

1. Install recommended extensions (see `.vscode/extensions.json`)
2. Configure PHP path in settings
3. Enable Xdebug for debugging

### 3. Git Setup

1. Initialize Git repository: `git init`
2. Add remote: `git remote add origin <your-repo-url>`
3. Make pre-commit hook executable: `chmod +x .git/hooks/pre-commit.bat`

### 4. GitHub Actions

1. Push to GitHub repository
2. Actions will automatically run on tags
3. Releases will be created automatically

## Usage Examples

### Running Tests
```bash
# Test plugin functionality
npm run test
# or
php test-plugin.php

# Quick debugging
npm run debug
# or
php debug-quick.php
```

### Deployment
```bash
# Deploy to local WordPress
npm run deploy:local

# Create production package
npm run deploy:prod

# Git-based deployment
npm run deploy:git
```

### Git Workflow
```bash
# Build and test
npm run build

# Commit changes
npm run commit "Your commit message"

# Push to repository
npm run push

# Create and push tag
npm run tag v1.0.0
npm run push -- --tags
```

## Customization

### 1. Plugin Information
Update these files with your plugin details:
- `your-plugin-name.php` - Plugin header and main class
- `package.json` - NPM package information
- `README.md` - This file

### 2. Database Tables
Modify `includes/class-database.php` to add your custom tables.

### 3. Admin Interface
Customize `includes/class-admin.php` for your admin needs.

### 4. Public Functionality
Update `public/class-public.php` for frontend features.

## Best Practices

### Security
- Always use `ABSPATH` checks
- Sanitize all inputs with WordPress functions
- Escape all outputs
- Use nonces for AJAX requests
- Follow WordPress capability checks

### Performance
- Use WordPress hooks and filters
- Implement proper caching
- Optimize database queries
- Minimize HTTP requests

### Code Quality
- Follow WordPress coding standards
- Use meaningful variable names
- Add proper documentation
- Write unit tests
- Use version control effectively

## Troubleshooting

### Common Issues

1. **PHP Syntax Errors**
   - Run `npm run lint` to check syntax
   - Use Cursor's PHP extension for real-time checking

2. **WordPress Integration Issues**
   - Ensure proper hook usage
   - Check capability requirements
   - Verify nonce implementations

3. **Database Problems**
   - Check table creation in activation hook
   - Verify database prefix usage
   - Test queries with debug tools

4. **Deployment Issues**
   - Check file permissions
   - Verify all dependencies included
   - Test on staging environment first

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review WordPress documentation
3. Use the debugging tools included
4. Create an issue in the repository

## License

GPL-2.0-or-later - Same as WordPress

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy coding!** 🚀
