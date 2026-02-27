# 🛡️ BKAIOT: Next-Gen AIoT Smart Home Security

![BKAIOT Banner](https://img.shields.io/badge/Project-BKAIOT-005eb8?style=for-the-badge)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_4.0-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Status](https://img.shields.io/badge/Status-In_Development-yellow)]()

> **Interdisciplinary Project (Đồ án Đa ngành) - Faculty of Computer Science & Engineering - HCMUT (BKU)**

## 📖 Overview

**BKAIOT** is an integrated Intelligent System designed to enhance home security and safety using edge AI and IoT technologies. This project addresses critical issues such as intrusion detection, fire safety, and elderly monitoring through real-time AI analysis and sensor data fusion.

**Key Components:**
1.  **Web Dashboard:** A high-performance, responsive control panel built with React 19 & Vite 7.
2.  **AI Engine:** YOLOv8-based object detection and anomaly recognition.
3.  **IoT Gateway:** Centralized communication hub using MQTT protocols.

---

## 🚀 Key Features

* **🔒 Secure Authentication:** Role-based access control (Buyer, Seller, Admin, Shipper).
* **📊 Real-time Monitoring:** Live visualization of sensor data (Temperature, Humidity, Gas/Smoke) via Adafruit IO.
* **📷 AI Surveillance:** Intelligent detection of human presence and abnormal behaviors (e.g., falling).
* **🔔 Instant Alerts:** Automated notifications via Telegram and visual/audible alarms.
* **📱 Modern UI/UX:** Fully responsive design powered by the new **TailwindCSS v4**.

---

## 🛠️ Tech Stack

We utilize the latest bleeding-edge technologies to ensure performance and scalability:

### Frontend
* **Core:** React 19, React DOM 19
* **Build Tool:** Vite 7 (Lightning-fast HMR)
* **Styling:** TailwindCSS v4
* **Routing:** React Router DOM 7
* **Icons:** Lucide React
* **Linting:** ESLint 9

### Backend & AI
* **Language:** Python 3.x
* **AI Model:** YOLOv8, OpenCV
* **Protocols:** MQTT, HTTP/REST

---

## ⚡ Getting Started

Follow these steps to set up the project locally.

### Prerequisites
* **Node.js** (Version 18+ recommended)
* **npm** (Node Package Manager)

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/your-username/BKAIOT.git](https://github.com/your-username/BKAIOT.git)
    cd BKAIOT
    ```

2.  **Install dependencies**
    *We use `package-lock.json` to ensure version consistency across the team.*
    ```bash
    npm install
    ```

3.  **Run the development server**
    Start the local server with Vite:
    ```bash
    npm run dev
    ```
    > Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

4.  **Build for Production** (Optional)
    To create an optimized build for deployment:
    ```bash
    npm run build
    npm run preview
    ```

---

## 📂 Project Structure

```text
BKAIOT/
├── public/              # Static assets (Favicon, Logo...)
├── src/
│   ├── assets/          # Images and fonts
│   ├── components/      # Reusable UI components
│   ├── pages/           # Main application pages (Dashboard, Login...)
│   ├── services/        # API handling (Mock data currently active)
│   ├── context/         # Global state management
│   ├── App.jsx          # Root component
│   └── main.jsx         # Entry point
├── package.json         # Dependency manifest
├── vite.config.js       # Vite configuration
└── README.md            # Project documentation