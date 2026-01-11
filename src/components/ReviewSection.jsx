import React from "react"; // <--- Fixed: Added React
import { useEffect } from "react";

export default function ReviewSection() {
  useEffect(() => {
    const counters = document.querySelectorAll(".counter");

    counters.forEach((counter) => {
      const target = +counter.dataset.target;
      let current = 0;
      const increment = target / 80;

      const update = () => {
        if (current < target) {
          current += increment;
          counter.innerText =
            target === 4.8 ? current.toFixed(1) : Math.ceil(current);
          requestAnimationFrame(update);
        } else {
          counter.innerText = target;
        }
      };

      update();
    });
  }, []);

  return (
    <section className="wom-section">
      <div className="container">
        <h2 className="title">
          ⭐ Loved by <span className="counter" data-target="12000">0</span>+
          customers
        </h2>
        {/* ... The rest of your code is fine ... */}
        {/* Just make sure the file ends with the closing tags */}
      </div>
    </section>
  );
}