import React from 'react';
import '../css_style/FrontPage.css';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const backgroundImageUrl =
    'https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1920&q=80';

  return (
    <div
      className="landing-container"
      style={{ backgroundImage: `linear-gradient(to right, #e0c3fc, #8ec5fc), url(${backgroundImageUrl})` }}
    >
      <div className="overlay">
        <div className="left-section">
          <h1 className="title">Conference Expense Planner</h1>
          <p className="subtitle">Plan your next major event with ease and confidence!</p>
          <button className="get-started" onClick={onGetStarted}>
            Get Started
          </button>
        </div>
        <div className="right-section">
          <p>
            Welcome to <strong>BudgetEase Solutions</strong>, your reliable partner in simplifying budgeting and financial planning. 
            We provide intuitive and accessible solutions tailored for individuals, professionals, and businesses alike.
          </p>
          <p>
            Our platform is designed to enhance financial awareness, provide clarity in planning, and offer a streamlined experience 
            as you organize conferences or any kind of professional event.
          </p>
          <p>
            Experience the ease of managing expenses with powerful tools that support your financial goals.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
