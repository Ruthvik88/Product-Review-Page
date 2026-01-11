import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ALL_REVIEWS = [
  { 
    id: 1, 
    name: "Sahil Xavi", 
    location: "Ernakulam, India", 
    title: "Crunchy goodness 🥜", 
    text: "Feeling kinda low energy but this stuff, man, it's like a hug in a jar. Thick and crunchy, no weird stuff.", 
    stars: 5, 
    tag: "Premium", 
    isDark: false 
  },
  { 
    id: 2, 
    name: "Gaurav Joshi", 
    location: "Nagpur, India", 
    title: "Surprisingly Good Vibes", 
    text: "Was feeling kinda bleh, but this peanut butter... wow. The glass jar feels classy too.", 
    stars: 5, 
    tag: "Travel Size", 
    isDark: true 
  },
  { 
    id: 3, 
    name: "Omkar Rao", 
    location: "Hyderabad, India", 
    title: "Just what I needed!", 
    text: "Flavor hit right... no sugar added and the glass jar is reusable. 10/10 would buy again.", 
    stars: 5, 
    tag: "Large", 
    isDark: false 
  },
  { 
    id: 4, 
    name: "Uday Iyer", 
    location: "Cochin, India", 
    title: "Peanut butter vibes 🎸", 
    text: "No junk, just pure roasted peanuts. The texture is unreal.", 
    stars: 5, 
    tag: "1kg Pack", 
    isDark: true 
  },
  { 
    id: 5, 
    name: "Chirag Uppal", 
    location: "Yavatmal, India", 
    title: "When Hangry Hits", 
    text: "Was feeling super stressed and just needed something... this butter hit the spot! Thick, earthy, and 100% real.", 
    stars: 4, 
    tag: "Natural", 
    isDark: false 
  },
  { 
    id: 6, 
    name: "Pranav F.", 
    location: "Surat, India", 
    title: "Perfect snack", 
    text: "Tried this while feeling all sorts of hungry. Honestly, it hit right. Just roasted peanuts.", 
    stars: 5, 
    tag: "Student Pick", 
    isDark: true 
  },
  // --- NEW REVIEWS ADDED BELOW ---
  { 
    id: 7, 
    name: "Arjun Singh", 
    location: "Jaipur, India", 
    title: "Gym Essential 💪", 
    text: "I add a scoop to my protein shake every morning. It mixes well and the protein content is exactly what I need.", 
    stars: 5, 
    tag: "Fitness", 
    isDark: false 
  },
  { 
    id: 8, 
    name: "Meera K.", 
    location: "Pune, India", 
    title: "Kids love it!", 
    text: "Finally found something my picky eaters enjoy on their toast. No palm oil is a huge plus for me as a mom.", 
    stars: 5, 
    tag: "Family Pack", 
    isDark: true 
  },
  { 
    id: 9, 
    name: "Zara Khan", 
    location: "Mumbai, India", 
    title: "Baking Game Changer", 
    text: "Used the Dark Chocolate version for my brownies and they turned out fudgy and perfect. Highly recommend!", 
    stars: 4, 
    tag: "Baker's Choice", 
    isDark: false 
  }
];

export default function ReviewGrid() {
  const gridRef = useRef(null);

  useEffect(() => {
    const cards = gridRef.current.children;
    gsap.fromTo(cards,
      { y: 100, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 85%" }
      }
    );
  }, []);

  return (
    <section className="grid-section">
      <h2 className="grid-title">Community Love</h2>
      <p className="grid-subtitle">Real stories from the Maska family</p>
      <div className="reviews-grid" ref={gridRef}>
        {ALL_REVIEWS.map((review) => (
          <div key={review.id} className={`review-card ${review.isDark ? "card-dark" : "card-light"}`}>
            <div className="card-top">
              <h3 className="card-title">"{review.title}"</h3>
              <div className="mascot-icon">🥜</div>
            </div>
            <p className="card-text">{review.text}</p>
            <div className="stars">{"⭐".repeat(review.stars)}</div>
            <div className="card-footer">
              <div className="user-info">
                <span className="user-name">{review.name}</span>
                <span className="user-loc">{review.location}</span>
              </div>
              <div className="card-badge">{review.tag}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}