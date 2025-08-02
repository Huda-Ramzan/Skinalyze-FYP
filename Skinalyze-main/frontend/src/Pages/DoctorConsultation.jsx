import React from "react";
import { Link } from "react-router-dom";

const DoctorConsultation = () => {
  return (
    <div className="doctorconsult-container">
      <div className="doctorconsult-box">
        <img 
          src="https://plus.unsplash.com/premium_photo-1661779717978-d7937fa08250?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWVkaWNhbCUyMGNvbnN1bHRhdGlvbnxlbnwwfHwwfHx8MA%3D%3D" 
          alt="Doctor Consultation" 
          className="doctorconsult-image" 
        />
        <h2 className="doctorconsult-title">Instant Doctor Consultation</h2>
        <h4 className="doctorconsult-subtitle">Your Health, Our Priority</h4>
        <p className="doctorconsult-text">
          Get expert medical advice from trusted professionals anytime, anywhere. Our platform 
          ensures you receive quality healthcare consultations with ease. Schedule an appointment or 
          get real-time consultation now.
        </p>
        <p className="doctorconsult-text">
          Our separate, dedicated module is designed to cater to your medical needs with advanced 
          features such as video calls, prescription management, and appointment tracking.
        </p>
        <p className="doctorconsult-text">
          Don't wait in long queues—connect with certified doctors from the comfort of your home. 
          Your well-being is just a click away!
        </p>
        <Link to="/doctorconsult/ChomePage" className="doctorconsult-button">
          Consult Now
        </Link>
      </div>

      <style>
        {`
          .doctorconsult-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background-color: #f9f9f9;
            padding: 20px;
          }

         

          .doctorconsult-image {
            width: 79%;
            border-radius: 10px;
            margin-bottom: 20px;
          }

          .doctorconsult-title {
            font-size: 32px;
            font-weight: bold;
            color: #1f2937;
          }

          .doctorconsult-subtitle {
            font-size: 22px;
            color: #6b7280;
            margin-top: 12px;
          }

          .doctorconsult-text {
            color: #374151;
            font-size: 18px;
            margin-top: 16px;
            line-height: 1.6;
          }

          .doctorconsult-button {
            display: inline-block;
            margin-top: 24px;
            background-color:#555;
            color: white;
            padding: 14px 28px;
            border-radius: 10px;
            text-decoration: none;
            font-weight: bold;
            font-size: 18px;
            transition: transform 0.2s, background 0.3s;
          }

          .doctorconsult-button:hover {
            background-color: #555;
            transform: scale(1.05);
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

export default DoctorConsultation;
