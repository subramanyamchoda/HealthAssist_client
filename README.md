# 🧠 HealthAssist – AI-Powered Smart Healthcare Platform

![HealthAssist Banner](https://images.unsplash.com/photo-1588776814546-ec7e0d1f0a08)

---

## 🌟 Overview

**HealthAssist** is a modern AI-driven healthcare web application that helps users **analyze symptoms, detect skin conditions, and find nearby hospitals** using real-time APIs and machine learning models.

It combines **AI chat, computer vision, and location services** into a single intelligent platform.

> ⚠️ Disclaimer: This project is for educational and informational purposes only and does not replace professional medical advice.

---

## 🚀 Core Features

### 🤖 AI Symptom-Based Chatbot

* Interactive chatbot powered by **Grok AI API**
* Understands user symptoms using NLP
* Provides possible conditions and health suggestions
* Conversational interface for better user experience

---

### 🧴 Skin Disease Detection (AI/ML)

* Upload an image of skin condition
* AI model predicts possible disease
* Model trained on dataset from **Kaggle**
* Uses deep learning for image classification

---

### 📍 Nearby Hospitals Finder

* Detects user location
* Finds nearby hospitals in real-time
* Integrated with **Geoapify API**
* Displays results on interactive maps

---

### 📊 Health Data Management

* Stores user health history securely
* Tracks symptoms and reports
* Personalized insights

---

### 🔐 Authentication & Security

* Secure login system
* User-specific data protection
* Backend validation & API security

---

## 🖼️ Screenshots

### 🏠 Landing Page

![Home](https://images.unsplash.com/photo-1576091160550-2173dba999ef)

### 🤖 AI Chatbot

![Chat](https://images.unsplash.com/photo-1581093588401-22f07c6d1c4b)

### 🧴 Skin Detection

![Skin](https://images.unsplash.com/photo-1606813907291-d86efa9b94db)

### 📍 Hospital Finder

![Map](https://images.unsplash.com/photo-1502920917128-1aa500764b2c)

---

## 🛠️ Tech Stack

### 💻 Frontend

* React.js
* Next.js
* Tailwind CSS
* Deployed on **Vercel**

---

### ⚙️ Backend

* Django REST Framework
* API-based architecture
* Deployed on **Render**

---

### 🗄️ Database

* PostgreSQL
* Managed using **Supabase**

---

### 🤖 AI & ML

* Grok AI API (Chatbot)
* Custom ML model for skin disease detection
* Dataset sourced from Kaggle

---

### 🌍 APIs & Integrations

* Geoapify API (Maps & location)
* Supabase (Database & auth)
* Gemini AI (Images used in UI generation)

---

## 📂 Project Structure

```bash
HealthAssist/
│── client/              # React frontend
│── server/              # Django backend
│── models/              # ML models
│── api/                 # API routes
│── public/
│── assets/
│── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/subramanyamchoda/HealthAssist_client.git
cd HealthAssist_client
```

---

### 2️⃣ Setup Frontend

```bash
npm install
npm run dev
```

---

### 3️⃣ Setup Backend

```bash
cd backend
pip install -r requirements.txt
python manage.py runserver
```

---

### 4️⃣ Environment Variables

Create `.env` file:

```env
GROK_API_KEY=your_key
GEOAPIFY_API_KEY=your_key
SUPABASE_URL=your_url
SUPABASE_KEY=your_key
DATABASE_URL=your_postgresql_url
```

---

## 🚀 Deployment

### Frontend

* Hosted on **Vercel**

### Backend

* Hosted on **Render**

### Database

* PostgreSQL via **Supabase**

---

## 🔮 Future Enhancements

* 🧠 Advanced disease prediction models
* 📱 Mobile application (React Native)
* 🏥 Doctor appointment booking
* 🗣️ Voice-based AI assistant
* 🌐 Multi-language support

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a feature branch
3. Commit your changes
4. Submit a Pull Request

---

## 📜 License

MIT License

---

## 👨‍💻 Author

**Subramanyam Choda**

* GitHub: https://github.com/subramanyamchoda

---

## ⭐ Support

If you found this project useful, please give it a ⭐ on GitHub!

---

## 💡 Project Highlights

✔ AI Chatbot using Grok API
✔ Skin Disease Detection using ML
✔ Real-time Hospital Finder with Maps
✔ Full-stack (React + Django + PostgreSQL)
✔ Production-ready deployment

---
