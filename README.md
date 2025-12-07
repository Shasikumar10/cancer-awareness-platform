# 🎗️ Hope & Healing - Cancer Awareness & Support

# 🎗️ Cancer Awareness & Donation Platform

A modern, professional web application for cancer awareness and donation tracking with a beautiful UI. All amounts displayed in Indian Rupees (₹). Built with stunning UI effects, animations, and responsive design.

![Project Banner](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🎗️ Option 1: Cancer Awareness & Support
- **Landing Page** with compelling message and beautiful banner image
- **Contact Form** with real-time validation (Name, Email, Subject, Message)
- **Responsive Layout** - Works perfectly on all devices
- **🎁 BONUS**: Live Inspirational Quotes fetched from ZenQuotes API
- Beautiful hero section with animated statistics
- Floating cards with glassmorphism effects

### 📊 Option 2: Donation Tracking Dashboard
- **Real-time Donation Statistics** with animated counters
- **Total Donations**: $210,000 tracked
- **Total Donors**: 1,320 contributors
- **Average Donation**: Calculated dynamically
- **Interactive Line Chart** showing 6-month donation trends (Chart.js)
- **Donors Table** with recent transaction history
- **Monthly Goal Tracker** with animated progress bar
- Beautiful gradient cards with hover effects

## 🎨 Unique UI Features

- **Mode Selection System**: Choose between Awareness, Dashboard, or Combined view
- **Glassmorphism Effects**: Modern frosted glass design elements
- **Gradient Animations**: Smooth color transitions throughout
- **Floating Elements**: Animated cards that float on scroll
- **Counter Animations**: Numbers count up when scrolled into view
- **Particle Background**: Subtle animated particles
- **Smooth Transitions**: Butter-smooth page transitions
- **Intersection Observer**: Performance-optimized scroll animations
- **Custom Scroll-to-Top Button**: Easy navigation
- **Form Success Animation**: Delightful form submission feedback

## 🛠️ Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with custom properties, flexbox, grid
- **JavaScript (ES6+)**: Vanilla JS with async/await
- **Chart.js**: Interactive data visualization
- **Font Awesome**: Beautiful icons
- **Google Fonts**: Poppins & Playfair Display
- **ZenQuotes API**: Real-time inspirational quotes

## 📁 Project Structure

```
Assignment/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🚀 Quick Start

### Local Development

1. **Clone or download** this repository
2. **Open `index.html`** in your browser
3. That's it! No build process or dependencies needed

```bash
# Or use a local server (optional)
python -m http.server 8000
# Then visit: http://localhost:8000
```

## 🌐 Deployment Instructions

### Option 1: GitHub Pages (Recommended)

1. **Create a new repository** on GitHub
2. **Push your code**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Cancer Awareness & Support website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to repository **Settings**
   - Scroll to **Pages** section
   - Source: Select `main` branch and `/ (root)` folder
   - Click **Save**
   - Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

### Option 2: Netlify

1. **Visit** [Netlify](https://www.netlify.com/)
2. **Sign up/Login** with GitHub
3. **Drag and drop** your project folder to Netlify
4. Your site will be live instantly with a URL like: `https://random-name.netlify.app`

**OR use Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 3: Vercel

1. **Visit** [Vercel](https://vercel.com/)
2. **Sign up/Login** with GitHub
3. **Import your repository**
4. Vercel will auto-detect and deploy
5. Your site will be live at: `https://YOUR_PROJECT.vercel.app`

**OR use Vercel CLI:**
```bash
npm install -g vercel
vercel --prod
```

### Option 4: Render

1. **Visit** [Render](https://render.com/)
2. **Create a new Static Site**
3. **Connect your GitHub repository**
4. Build Command: Leave empty (static site)
5. Publish Directory: `.` (root)
6. Deploy!

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## 🎯 Key Functionalities

### Contact Form Features
- ✅ Real-time validation
- ✅ Email format checking
- ✅ Minimum character requirements
- ✅ Error messages with animations
- ✅ Success feedback
- ✅ Form auto-reset after submission
- ✅ No backend required (frontend validation demo)

### Dashboard Features
- ✅ Animated counter effects
- ✅ Interactive line chart
- ✅ Real-time progress tracking
- ✅ Sortable donors table
- ✅ Trend indicators (up/down arrows)
- ✅ Dummy data for demonstration

### API Integration
- ✅ ZenQuotes API for inspirational quotes
- ✅ Fallback quotes if API fails
- ✅ Refresh button to load new quotes
- ✅ Loading animations

## 🎨 Color Palette

```css
Primary Pink:     #ff6b9d
Secondary Pink:   #c44569
Accent Orange:    #ffa502
Dark:            #1e272e
Light:           #f5f6fa
Gradient 1:      #667eea → #764ba2
Gradient 2:      #f093fb → #f5576c
Gradient 3:      #4facfe → #00f2fe
Gradient 4:      #43e97b → #38f9d7
```

## 🌟 Special Features

1. **Mode Selection System**: Users can choose their preferred view
2. **Persistent Mode**: Selection saved in localStorage
3. **Smooth Section Transitions**: Blur effects when switching modes
4. **Active Link Highlighting**: Navigation updates on scroll
5. **Intersection Observer**: Optimized scroll animations
6. **Custom Cursor Effects**: Interactive hover states
7. **Loading States**: Beautiful loaders for async operations

## 📊 Dashboard Dummy Data

The dashboard displays 6 months of donation data:
- January: $25,000 (150 donors)
- February: $32,000 (180 donors)
- March: $28,000 (165 donors)
- April: $38,000 (210 donors)
- May: $42,000 (245 donors)
- June: $45,000 (270 donors)

**Total**: $210,000 from 1,320 donors

## 🔧 Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #YOUR_COLOR;
    --secondary-color: #YOUR_COLOR;
}
```

### Update Donation Data
Edit the `donationData` object in `script.js`:
```javascript
const donationData = {
    months: ['Jan', 'Feb', ...],
    donations: [25000, 32000, ...],
    donors: [150, 180, ...]
};
```

### Change API
Replace ZenQuotes API in `script.js`:
```javascript
const response = await fetch('YOUR_API_URL');
```

## 📝 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📄 License

This project is open source and available for educational purposes.

## 👤 Author

Created with ❤️ for cancer awareness

## 🙏 Acknowledgments

- **Unsplash** for beautiful images
- **Font Awesome** for icons
- **Chart.js** for data visualization
- **ZenQuotes API** for inspirational content
- **Google Fonts** for typography

## 📞 Support

For questions or support, use the contact form on the website!

---

**⭐ If you like this project, please give it a star!**

**🌐 Live Demo**: [Deploy and add your link here]

---

### 🎯 Assignment Completion Checklist

#### Option 1 - Web Page Task ✅
- [x] Landing page with short message
- [x] Banner image
- [x] Contact form (Name, Email, Message)
- [x] No backend required
- [x] Basic responsive layout
- [x] **BONUS**: Real-time quotes from public API ✨

#### Option 2 - Dashboard Task ✅
- [x] Total donations received
- [x] Number of donors
- [x] Simple table showing donation trends
- [x] Interactive chart
- [x] Dummy data implementation

#### Additional Features ✨
- [x] Unique design with beautiful UI effects
- [x] Glassmorphism and gradient animations
- [x] Mode selection system
- [x] Smooth transitions and animations
- [x] Fully responsive design
- [x] Form validation
- [x] Loading states
- [x] Error handling
- [x] LocalStorage integration

**Status**: ✅ All requirements completed + Enhanced with extra features!
