Skinalyze – AI-Powered Skincare Recommendation & Consultation Platform

Skinalyze is a **full-stack AI-powered skincare recommendation system** that analyzes facial images to detect skin concerns and provides **personalized product recommendations**.  
It also includes an **online doctor consultation module** and an **integrated eCommerce system** for seamless skincare product browsing and ordering.

---

## 🚀 Features

- **AI-Powered Skin Analysis**  
  - Upload a face image to detect concerns like acne, dark spots, and pigmentation.  

- **Personalized Product Recommendations**  
  - Categorized suggestions: serums, cleansers, toners, sunscreens.  

- **Doctor Consultation Module**  
  - Users can book online consultations with dermatologists.  

- **Integrated eCommerce System**  
  - Browse recommended products, add to cart, and confirm orders.  
  - Supports payments via **Easypaisa, JazzCash, and Bank Transfer**.  

- **Dynamic Product Filtering**  
  - Instantly filter products by category without page reload.  

---

🛠 Tech Stack

**Frontend:**  
- React.js  
- Tailwind CSS  

**Backend:**  
- Django & Django REST Framework (DRF)  
- Python (Machine Learning Model for skin analysis)  

**Database:**  
- PostgreSQL / SQLite (for Django backend)  
- MongoDB / Local JSON (for products, optional)  

**Other Tools:**  
- Git & GitHub for Version Control  
- Heroku (for hosting recommendation API)  

---

Installation & Setup

### **1️⃣ Clone the Repository**
```bash
git clone https://github.com/yourusername/Skinalyze.git
cd Skinalyze

------
Setup Backend (Django):
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate      # Windows
source venv/bin/activate   # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver

------
Setup Frontend (React):
cd frontend

# Install dependencies
npm install

# Start development server
npm start

--------
Authors
Huda: https://github.com/Huda-Ramzan
Rania: https://github.com/Rania-Ali-1
Aiman: https://github.com/Aiman-002
