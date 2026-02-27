import { useEffect, useState } from "react";
import "./App.css";
import GenreSelect from "./GenreSelect";
import HomePage from "./HomePage";

export default function App() {
  const [flipped, setFlipped] = useState(false);
  const [showGenreSelect, setShowGenreSelect] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState([]);
  
  // Signup form states
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupError, setSignupError] = useState("");

  useEffect(() => {
    const pupils = document.querySelectorAll(".pupil");

    const moveEyes = (e) => {
      pupils.forEach((pupil) => {
        const eye = pupil.parentElement.getBoundingClientRect();

        const cx = eye.left + eye.width / 2;
        const cy = eye.top + eye.height / 2;

        const dx = Math.max(-3, Math.min(3, (e.clientX - cx) / 20));
        const dy = Math.max(-5, Math.min(5, (e.clientY - cy) / 15));

        pupil.style.transform = `translate(${dx}px, ${dy}px)`;
      });
    };

    window.addEventListener("mousemove", moveEyes);
    return () => window.removeEventListener("mousemove", moveEyes);
  }, []);

  const validateSignup = () => {
    // Validate name - only letters and spaces allowed
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!signupName.trim()) {
      setSignupError("Name is required");
      return false;
    }
    if (!nameRegex.test(signupName)) {
      setSignupError("Name can only contain letters");
      return false;
    }

    // Validate email - must be gmail.com format
    const emailRegex = /^[^\s@]+@gmail\.com$/;
    if (!signupEmail.trim()) {
      setSignupError("Email is required");
      return false;
    }
    if (!emailRegex.test(signupEmail)) {
      setSignupError("Email must be a valid gmail.com address");
      return false;
    }

    // Validate password - must be exactly 1234
    if (signupPassword !== "1234") {
      setSignupError("Password must be 1234");
      return false;
    }

    setSignupError("");
    return true;
  };

  const handleSignUp = () => {
    if (validateSignup()) {
      setShowGenreSelect(true);
    }
  };

  const handleGenreComplete = (genres) => {
    setSelectedGenres(genres);
    console.log("Selected genres:", genres);
    // Stay on genre page for a moment, then continue
    setTimeout(() => {
      setShowGenreSelect(false);
    }, 500);
  };

  if (showGenreSelect) {
    return <GenreSelect onComplete={handleGenreComplete} />;
  }

  if (selectedGenres.length > 0) {
    return <HomePage selectedGenres={selectedGenres} />;
  }

  return (
    <div className="page">
      <div className={`card-wrapper ${flipped ? "flipped" : ""}`}>
        {/* LOGIN SIDE */}
        <div className="card front">
          <Cat />
          <h2>Welcome Back</h2>
          <input type="email" placeholder="Email" />
          <input  onClick={handleSignUp}type="password" placeholder="Password" />
          <button>Login</button>
          <p className="switch" onClick={() => setFlipped(true)}>
            Don't have an account? Sign Up
          </p>
        </div>

        {/* SIGNUP SIDE */}
        <div className="card back">
          <Cat />
          <h3>Create Account</h3>
          <input
            type="text"
            placeholder="Full Name"
            value={signupName}
            onChange={(e) => setSignupName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email (gmail.com)"
            value={signupEmail}
            onChange={(e) => setSignupEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password (1234)"
            value={signupPassword}
            onChange={(e) => setSignupPassword(e.target.value)}
          />
          {signupError && <p className="error-message">{signupError}</p>}
          <button onClick={handleSignUp}>Sign Up</button>
          <p className="switch" onClick={() => setFlipped(false)}>
            Already have an account? Login
          </p>
        </div>
      </div>
    </div>
  );
}

function Cat() {
  return (
    <div className="cat">
      <img src="Mocha.jpeg" alt="cat" />
      <div className="eye left">
        <div className="pupil"></div>
      </div>

      <div className="eye right">
        <div className="pupil"></div>
      </div>
    </div>
  );
}