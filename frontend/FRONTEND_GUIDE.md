# Frontend Installation & Development Guide

## Prerequisites

- Node.js (v14+) and npm installed
- Backend server running on `http://localhost:5000`

## Installation Steps

### 1. Install Dependencies

Navigate to the frontend directory and install all required packages:

```powershell
cd c:\Users\IT\Project-classification\frontend
npm install
```

This will install:
- React 18.2.0
- React DOM 18.2.0
- Axios (HTTP client)
- React Scripts (build tools)

### 2. Start Development Server

```powershell
npm start
```

This will:
- Start the development server on `http://localhost:3000`
- Automatically open your browser
- Enable hot-reloading (changes update instantly)

### 3. Build for Production

```powershell
npm run build
```

This creates an optimized production build in the `build/` folder.

## Project Structure

```
frontend/
├── public/
│   └── index.html           # HTML entry point
├── src/
│   ├── index.js             # React entry point
│   ├── App.js               # Main application component
│   ├── App.css              # Global styles
│   └── components/
│       ├── PredictionForm.js # Form component
│       └── ResultCard.js     # Result display component
├── package.json             # Dependencies and scripts
└── node_modules/            # Installed packages
```

## Component Overview

### App.js (Main Component)
- Manages application state
- Handles form submission
- Manages API communication
- Displays loading/error states
- Renders form and result components

### PredictionForm.js
- Collects user input
- Validates form data
- Submits prediction request
- Provides clear field labels and placeholders
- Includes reset functionality

### ResultCard.js
- Displays prediction result
- Shows confidence score
- Visualizes confidence with progress bar
- Provides user-friendly messaging
- Different styling for approved/denied

## Styling

The application uses:
- Modern CSS with flexbox and grid
- Responsive design (mobile-first)
- Gradient backgrounds
- Smooth transitions and animations
- Professional color scheme (purple/blue gradients)

Key features:
- Mobile-responsive layout
- Touch-friendly buttons
- Clear visual hierarchy
- Accessible form controls

## Available Scripts

### Development
```powershell
npm start           # Start dev server (port 3000)
```

### Production
```powershell
npm run build       # Create optimized build
npm run eject       # Expose webpack config (irreversible)
```

### Testing
```powershell
npm test            # Run test suite
```

## API Integration

The app communicates with the backend at:
```
POST http://localhost:5000/api/predict
```

### Request Format
```javascript
{
  "age": number,
  "income": number,
  "credit_score": number,
  "gender": string,
  "occupation": string,
  "education_level": string,
  "marital_status": string
}
```

### Response Format
```javascript
{
  "success": boolean,
  "prediction": number (0 or 1),
  "status": string ("Approved" or "Denied"),
  "confidence": number (percentage)
}
```

## Configuration

### Change Backend URL

If backend runs on a different port, update `frontend/src/App.js`:

```javascript
// Change this line:
const response = await fetch('http://localhost:5000/api/predict', {

// To match your backend URL:
const response = await fetch('http://localhost:8000/api/predict', {
```

### Change Port

To run React on a different port:

```powershell
# Windows
$env:PORT=3001; npm start

# Or set permanently in .env file
echo "PORT=3001" > .env
```

## Troubleshooting

### Issue: npm command not found
**Solution:** Install Node.js from https://nodejs.org/

### Issue: Port 3000 already in use
**Solution:** 
```powershell
# Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
$env:PORT=3001; npm start
```

### Issue: Backend connection error
**Solution:**
1. Ensure backend server is running: `http://localhost:5000/api/health`
2. Check backend is accessible from your network
3. Verify CORS is enabled in backend

### Issue: Page won't update on save
**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart npm start
- Check console for errors (F12)

### Issue: Dependencies installation fails
**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Delete lock file and node_modules
Remove-Item -Recurse node_modules
Remove-Item package-lock.json

# Reinstall
npm install
```

## Development Best Practices

### File Organization
- Keep components in `components/` folder
- One component per file
- Use clear, descriptive names
- Group related files together

### Code Style
- Use functional components with hooks
- Follow React naming conventions
- Add comments for complex logic
- Keep functions small and focused

### Performance
- Avoid unnecessary re-renders
- Memoize expensive computations
- Load-test with large datasets
- Monitor network requests

### Accessibility
- Use semantic HTML
- Include ARIA labels
- Ensure keyboard navigation
- Test with screen readers

## Browser Support

The app works on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Option 1: Netlify

```bash
npm run build
# Then drag & drop 'build' folder to Netlify
```

### Option 2: Vercel

```bash
npm install -g vercel
npm run build
vercel
```

### Option 3: GitHub Pages

```bash
npm install --save-dev gh-pages
# Update package.json with homepage URL
npm run build
npm run deploy
```

## Customization Guide

### Change Colors

Edit `frontend/src/App.css`:

```css
/* Change primary color */
.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Replace with your colors */
}
```

### Change Form Fields

Edit `frontend/src/components/PredictionForm.js`:

```javascript
// Add new input:
<input
  type="number"
  name="newField"
  value={formData.newField}
  onChange={handleChange}
/>

// Update formData state
const [formData, setFormData] = useState({
  // ... existing fields
  newField: '',
});
```

### Change Text

All user-facing text is in the component files. Search and replace as needed:
- `App.js` - Main titles
- `PredictionForm.js` - Form labels
- `ResultCard.js` - Result messages

## Performance Tips

1. **Lazy Load Components**
   ```javascript
   const ResultCard = React.lazy(() => import('./ResultCard'));
   ```

2. **Optimize Images**
   - Use optimized formats (WebP)
   - Implement responsive images

3. **Reduce Bundle Size**
   - Remove unused dependencies
   - Use tree-shaking

4. **Caching**
   - Implement service workers
   - Cache API responses

## Testing

### Unit Tests
```powershell
npm test
```

### E2E Tests (optional)
```powershell
npm install -D cypress
npx cypress open
```

## Security Notes

### Current Configuration
- ✅ Client-side validation
- ✅ CORS headers checked
- ✅ No sensitive data stored locally

### For Production
- [ ] Implement HTTPS
- [ ] Add authentication
- [ ] Sanitize user input
- [ ] Use secure API calls
- [ ] Implement rate limiting on frontend

## Environment Variables

Create `.env` file in `frontend/`:

```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=5000
```

Use in code:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

## Additional Resources

- [React Documentation](https://react.dev)
- [Create React App Guide](https://create-react-app.dev)
- [CSS Tricks](https://css-tricks.com)
- [MDN Web Docs](https://developer.mozilla.org)

## Support & Feedback

For issues or suggestions:
1. Check the console (F12) for errors
2. Review browser network tab
3. Check backend logs
4. Consult troubleshooting guide

---

**Happy coding!** Feel free to customize and extend this application further.
