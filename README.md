# 📅 Multi-Platform Order Calendar (Microfrontend Architecture)

A unified order tracking dashboard that consolidates orders from **Paytm**, **Amazon**, **Flipkart**, **Cleartrip**, **PVR Cinemas**, and **Practo** into a single, interactive calendar view with real-time Mermaid workflow visualizations.

![React](https://img.shields.io/badge/React-18.3-blue) ![Vite](https://img.shields.io/badge/Vite-6.0-purple) ![Mermaid](https://img.shields.io/badge/Mermaid-10.6-green) ![Module Federation](https://img.shields.io/badge/Module_Federation-Vite-orange)

## 🏗️ Microfrontend Architecture

This project has been refactored into a **Microfrontend Architecture** using **Vite Module Federation**. It consists of three federated applications running in a monorepo workspace:

1.  **Host App** (Port: `5000`): The shell application that orchestrates the UI and manages state.
2.  **Calendar Remote** (Port: `5001`): Exposes the header, calendar grid, and statistics panels.
3.  **Details Remote** (Port: `5002`): Exposes the detailed order view, empty state, and workflow diagram logic.

## ✨ Features

### 🗓️ **Unified Calendar View**
- **Monthly Grid Layout**: Visual representation of all orders across platforms
- **Date-based Organization**: Orders grouped by date for easy tracking
- **Today Indicator**: Highlighted current date with distinct styling

### 🎯 **Platform Integration**
Track orders from 6 major platforms:
- **🛒 Amazon**, **📦 Flipkart**, **✈️ Cleartrip**, **🎬 PVR Cinemas**, **💊 Practo**, **💳 Paytm**

### 🔍 **Smart Filtering & Search**
- **Platform Filters**: Toggle visibility of specific platforms
- **Real-time Search**: Find orders by title or order ID

### 📊 **Detailed Order View**
- **Order Summary**: ID, amount, date, and status interactively displayed
- **Interactive Workflow Diagram**: Live Mermaid chart showing order progression loaded from a remote microfrontend
- **Quick Actions**: Download, share, and view options

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
```bash
cd c:\Users\Admin\Downloads\booking
```

2. **Install dependencies (Workspace root)**
```bash
npm install
```

3. **Start the development servers**
   This command starts the Host and both Remote applications simultaneously.
```bash
npm run dev
```

4. **Open your browser**
   Access the main Host application at:
```
http://localhost:5000
```
*(Remotes are running at `:5001` and `:5002` but are consumed by the host)*

## 🏗️ Project Structure

```
booking/
├── apps/
│   ├── host/               # Main Shell Application
│   │   ├── src/App.jsx     # Consumes federated modules
│   │   └── vite.config.js  # Federation Config (Host)
│   │
│   ├── calendar-remote/    # Remote 1: Calendar & Header
│   │   ├── src/components/ # Shared components (Header, CalendarPanel...)
│   │   └── vite.config.js  # Federation Config (Exposes modules)
│   │
│   └── details-remote/     # Remote 2: Details & Workflow
│       ├── src/components/ # Shared components (OrderDetails, Mermaid...)
│       └── vite.config.js  # Federation Config (Exposes modules)
│
├── package.json            # Workspace Root Configuration
└── README.md
```

## 🔧 Technology Stack

- **React 18.3** - UI framework
- **Vite 6.0** - Build tool and dev server
- **Vite Plugin Federation** - Microfrontend implementation
- **Mermaid 10.6** - Workflow diagram rendering
- **Lucide React** - Icon library
- **MUI (Material UI)** - Component library and styling

## 📄 License

This is a demonstration project created for educational purposes.

---

**Built with ❤️ using React, Vite, and Module Federation**
