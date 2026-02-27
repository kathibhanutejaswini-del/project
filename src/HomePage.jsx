import { useState } from "react";
import Navbar from "./Navbar";
import Post from "./Post";

const postsData = [
  {
    username: "Alex Johnson",
    topic: "Voyager Spacecraft",
    content:
      "Just learned that Voyager 1 has been traveling in space for over 45 years and is still sending data back to Earth! The Golden Record aboard contains sounds and images from Earth. Absolutely mind-blowing to think about humanity's achievement. 🚀",
  },
  {
    username: "Tech Enthusiast",
    topic: "Nothing OS 4.0",
    content:
      "Nothing OS 4.0 is officially here! The minimalist design philosophy is revolutionary. The transparency effects and glyph interface are next-level. Anyone else trying it out? Let's discuss the experience.",
  },
  {
    username: "Sarah Beauty",
    topic: "Hair Styling Mini Guide",
    content:
      "Quick hair styling guide for everyday looks: 1) Beach waves with a curling iron (8 sec per section), 2) Sleek ponytail with smoothing serum, 3) Messy bun in 2 minutes. Pro tip: Use dry shampoo before styling! 💇‍♀️",
  },
  {
    username: "Nature Explorer",
    topic: "Cold vs Warm Blooded Animals",
    content:
      "Fun facts: Cold-blooded reptiles like snakes are actually faster in warm environments than warm-blooded mammals initially! Plus, they need 10-20x less food. Nature is incredibly efficient. Fascinating stuff! 🐍",
  },
  {
    username: "Gaming Guru",
    topic: "The Witcher 4 Game",
    content:
      "Rumors about The Witcher 4 indicate the game might shift to a new protagonist. I'm excited but also anxious about what happens to Geralt. What are your thoughts? Should CDPR continue with him or explore new stories? 🎮",
  },
  {
    username: "Animation Fan",
    topic: "Invincible vs Conquest",
    content:
      "The Invincible animation's fight scenes are absolutely insane! The Conquest battle is one of the most brutal yet beautifully animated sequences I've ever seen. The sound design complements the action perfectly. What's your favorite episode?",
  },
  {
    username: "Coffee Blogger",
    topic: "Best Coffee Brewing Methods",
    content:
      "Tried the pour-over method today and honestly, the taste is incomparable to regular drip coffee. Takes 5 more minutes but absolutely worth it. Who else is a coffee enthusiast here? ☕",
  },
  {
    username: "Space Nerd",
    topic: "Black Holes Explained",
    content:
      "Black holes don't actually 'suck' things in like a vacuum. Objects just fall into them due to gravitational force, just like falling to Earth, but infinitely stronger. The event horizon is the point of no return. Mind = blown 🌌",
  },
  {
    username: "Fitness Coach",
    topic: "Home Workout Tips",
    content:
      "You don't need a gym to get fit! Bodyweight exercises like push-ups, squats, and planks are incredibly effective. Combine them into circuits and you've got a full-body workout in 30 minutes. Who's joining the challenge? 💪",
  },
  {
    username: "Book Lover",
    topic: "Must-Read Science Fiction",
    content:
      "Currently reading 'Dune' and I finally understand the hype! The world-building is absolutely extraordinary. If you love sci-fi, this is a must-read. Frank Herbert's imagination is unparalleled. Anyone else a fan? 📚",
  },
  {
    username: "AI Developer",
    topic: "Future of Artificial Intelligence",
    content:
      "AI is advancing at an exponential rate. ChatGPT was just the beginning. I predict we'll see specialized AI systems that revolutionize every industry within the next 5 years. What are your predictions? 🤖",
  },
  {
    username: "Travel Bug",
    topic: "Hidden Gems Around the World",
    content:
      "Just returned from Iceland and Iceland's Jökulsárlón Glacier Lagoon is absolutely breathtaking! The blue ice reflects like mirrors. Don't just visit Reykjavik - explore nature! Have you been? ✈️",
  },
  {
    username: "Quantum Physicist",
    topic: "Quantum Computing Breakthroughs",
    content:
      "Google's latest quantum computer solved a problem in minutes that would take classical computers thousands of years. We're entering a new era of computing. The implications for cryptography and drug discovery are enormous! 🔬",
  },
  {
    username: "Plant Parent",
    topic: "Indoor Plant Care Guide",
    content:
      "Monstera Deliciosa care: Bright indirect light, water when top inch is dry, humidity is your friend. Mine grew 3 new leaves this month! Plants aren't hard to keep alive, just understand their needs. Who has the healthiest plant? 🌱",
  },
  {
    username: "Music Producer",
    topic: "Music Production Tips",
    content:
      "The secret to good mixing: Take a break between sessions. Your ears need rest to hear things objectively. When I return after 2 hours, I always catch mistakes I missed before. Professional audio engineers know this trick! 🎵",
  },
  {
    username: "Weather Watcher",
    topic: "Climate Change Facts",
    content:
      "The atmosphere now contains 419 ppm of CO2 - the highest in 3 million years. Yet, renewable energy investments are breaking records. There's hope if we act now. Every action counts! 🌍",
  },
  {
    username: "Culinary Artist",
    topic: "Homemade Pasta Recipe",
    content:
      "Made fresh pasta from scratch today - just eggs and flour! The difference between homemade and store-bought is Night and day. Fresh fettuccine with simple butter and sage was pure heaven. Who wants the recipe? 🍝",
  },
  {
    username: "Psychology Insights",
    topic: "Power of Habit Formation",
    content:
      "It takes 66 days on average to form a habit, NOT 21 days! The key is consistency over perfection. Start small, be patient with yourself. Life-changing habits start with tiny, repetitive actions. What habit are you building? 🧠",
  },
];

export default function HomePage({ selectedGenres }) {
  const [currentSection, setCurrentSection] = useState("home");

  const handleNavClick = (section) => {
    setCurrentSection(section);
  };

  const handleBackHome = () => {
    setCurrentSection("home");
  };

  return (
    <div className="home-page">
      <Navbar onNavClick={handleNavClick} />

      {currentSection === "home" && (
        <div className="feed-container">
          <div className="feed">
            {postsData.map((post, index) => (
              <Post
                key={index}
                username={post.username}
                content={post.content}
                topic={post.topic}
              />
            ))}
          </div>
        </div>
      )}

      {currentSection === "library" && (
        <div className="section-view">
          <h1>Library</h1>
          <p>Your saved posts and bookmarks will appear here.</p>
          <button onClick={handleBackHome}>Back to Home</button>
        </div>
      )}

      {currentSection === "profile" && (
        <div className="section-view">
          <h1>Profile</h1>
          <p>Your profile information: {selectedGenres.join(", ")}</p>
          <button onClick={handleBackHome}>Back to Home</button>
        </div>
      )}

      {currentSection === "create" && (
        <div className="section-view">
          <h1>Create Post</h1>
          <textarea placeholder="What's on your mind?" className="create-textarea"></textarea>
          <button onClick={handleBackHome}>Cancel</button>
        </div>
      )}
    </div>
  );
}
