# Interactive Quiz Application

A modern, responsive quiz application built with React and Vite featuring a beautiful glassmorphism design and smooth user experience.

## 🎯 Project Overview

This is an interactive knowledge testing application that presents users with 4 multiple-choice questions across different pages. The app features a stunning gradient background with blur effects, progress tracking, and a comprehensive scoring system.

## ✨ Features

- **Multi-page Quiz Flow**: 4 question pages with seamless navigation
- **Progress Tracking**: Visual progress bar showing current question status
- **Local Storage**: Saves user answers and allows resuming from where left off
- **Scoring System**: 25 points per correct answer (100% total)
- **Responsive Design**: Glassmorphism UI with gradient backgrounds
- **Interactive Elements**: Hover effects and smooth transitions
- **Results Page**: Final score display with restart functionality

## 🎮 Quiz Questions

1. **Page 1**: "What sound does a cat make?" (Answer: Meow-Meow)
2. **Page 2**: "What would you probably find in your fridge?" (Answer: Icecream)
3. **Page 3**: "What color are bananas?" (Answer: Yellow)
4. **Page 4**: "How many stars are in the sky?" (Answer: Infinite)

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Routing**: React Router DOM 7.10.1
- **Styling**: Tailwind CSS 4.1.18 + Custom CSS
- **State Management**: React Hooks + Local Storage
- **Development**: ESLint for code quality

## 📁 Project Structure

```
src/
├── assets/
│   ├── luck.png          # "Best of Luck" image
│   ├── paw.gif           # Animated paw icon
│   └── react.svg         # React logo
├── pages/
│   ├── Page1.jsx         # Question 1: Cat sounds
│   ├── Page2.jsx         # Question 2: Fridge items
│   ├── Page3.jsx         # Question 3: Banana color
│   ├── Page4.jsx         # Question 4: Stars count
│   └── result.jsx        # Results/Score page
├── App.jsx               # Main routing component
├── App.css               # Global styles
├── index.css             # Base styles
└── main.jsx              # Application entry point
```

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎨 Design Features

- **Glassmorphism Effect**: Semi-transparent cards with backdrop blur
- **Gradient Backgrounds**: Multi-color gradients with smooth transitions
- **Custom Typography**: DM Serif Display for headings, Manrope for body text
- **Interactive States**: Hover effects and selection highlighting
- **Responsive Layout**: Viewport-based sizing (vw/vh units)
- **Shadow Effects**: Layered shadow rectangles for depth

## 💾 Data Persistence

The application uses browser's Local Storage to:
- Save user answers for each question
- Store individual question scores
- Allow users to resume quiz from any point
- Persist data across browser sessions

## 🎯 Scoring System

- Each correct answer: **25 points**
- Total possible score: **100 points**
- Incorrect answers: **0 points**
- Final score displayed as percentage

## 🔄 Navigation Flow

1. **Start**: Page 1 (Question 1)
2. **Progress**: Page 2 → Page 3 → Page 4
3. **Submit**: Navigate to Results page
4. **Restart**: Clear all data and return to Page 1

## 📱 Browser Compatibility

- Modern browsers supporting ES6+ features
- CSS backdrop-filter support required for blur effects
- Local Storage API support

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint code analysis

## 🎨 Customization

The app uses a consistent design system with:
- **Primary Colors**: #15313D (dark blue) to #3CABDA (light blue)
- **Background**: Multi-stop gradient with blur overlay
- **Cards**: Semi-transparent white with rounded corners
- **Fonts**: DM Serif Display (headings), Manrope (body)
