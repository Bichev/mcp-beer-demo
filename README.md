# 🍺 Legacy Ale Works - October Fest 2025 Campaign Dashboard

A beautiful, responsive React application for displaying marketing campaigns for Legacy Ale Works' October Fest 2025.

## ✨ Features

- **Beautiful Brewery-Themed Design** with autumn/October fest colors
- **Campaign Cards** displaying all essential information:
  - Campaign Name & Status (color-coded)
  - Budget with formatting
  - Start & End dates
  - Platform(s) with color coding
  - Beer Featured
  - ROI Percentage
  - Detailed descriptions
- **Smart Filtering** by Status and Platform
- **Budget Summary Dashboard** showing:
  - Total Budget
  - Active Budget
  - Planning Budget
  - Average Budget per Campaign
- **Fully Mobile-Responsive** design
- **Smooth Animations** and transitions
- **Modern UI** with Tailwind CSS

## 📸 Screenshots

### Full Dashboard View
The complete campaign dashboard showing all 5 marketing campaigns with budget summary, filters, and campaign cards.

![Full Dashboard](screenshots/full-dashboard.png)

### Active Campaigns Filter
Smart filtering in action - showing only active campaigns with real-time budget recalculation.

![Active Campaigns](screenshots/active-campaigns.png)

### Mobile Responsive Design
Fully responsive design that works beautifully on mobile devices with stacked layout and touch-friendly interactions.

![Mobile View](screenshots/mobile-view.png)

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
legacy-ale-works-campaigns/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── CampaignCard.jsx
│   │   ├── FilterBar.jsx
│   │   └── BudgetSummary.jsx
│   ├── data/           # Campaign data
│   │   └── campaigns.js
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies
├── tailwind.config.js  # Tailwind configuration
├── vite.config.js      # Vite configuration
└── README.md          # This file
```

## 🎨 Color Scheme

The app uses a custom autumn/brewery-themed color palette:

- **Autumn Colors** (Orange/Amber): For headers and accents
- **Brewery Colors** (Warm Browns): For backgrounds and complementary elements
- **Stout Colors** (Dark Browns): For footers and dark accents

## 🔧 Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Playfair Display & Inter** - Google Fonts for typography

## 📊 Campaign Data

The app currently displays 5 marketing campaigns:
1. TikTok Oktoberfest Blitz - $1,200
2. Facebook Fall Harvest Special - $950
3. Radio River City Stout - $800
4. Instagram IPA Week - $500
5. Email Duval Days - $300

**Total Budget:** $3,750

## 🎯 Filters

- **Status Filter:** All, Active, Planning, Completed, Cancelled
- **Platform Filter:** All, Instagram, Facebook, TikTok, Email, Local Radio

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices
- 📱 Tablets
- 💻 Desktops
- 🖥️ Large screens

## 🌟 Future Enhancements

This is a demo version. Potential future features:
- MongoDB integration for dynamic data
- Real-time campaign updates
- Analytics and reporting
- Campaign editing capabilities
- User authentication
- Export functionality

## 📝 License

This project is for demonstration purposes.

---

Made with 🍺 and ❤️ for Legacy Ale Works

