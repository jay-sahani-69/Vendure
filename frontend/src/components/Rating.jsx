import React, { useState } from "react";
import "../componentStyles/Rating.css";

function Rating({ value = 0, onRatingChange, disabled }) {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(value || 0);

  // handle mouseEnter
  const handleMouseEnter = (rating) => {
    if (!disabled) {
      setHoveredRating(rating);
    }
  };

  // handle Mouse Leave
  const handleMouseLeave = () => {
    if (!disabled) {
      setHoveredRating(0);
    }
  };

  // handle Click
  const handleClick = (rating) => {
    if (!disabled) {
      setSelectedRating(rating);
      onRatingChange && onRatingChange(rating);
    }
  };

  // Generating Stars
  const generateStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const isFilled = i <= (hoveredRating || selectedRating);
      stars.push(
        <span 
            key={i} 
            className={`star ${isFilled ? "filled" : "empty"}`}
            style={{pointerEvents: disabled ? "none" : "auto"}}
            onMouseEnter={() => handleMouseEnter(i)}
            onMouseLeave={() => handleMouseLeave()}
            onClick={() => handleClick(i)}
        >
          &#9733;
        </span>
      );
    }
    return stars;
  };

  return (
    <div>
      <div className="rating">{generateStars()}</div>
    </div>
  );
}

export default Rating;
