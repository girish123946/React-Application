import { useState } from "react";

export default function Rating() {
  const [rating, setRating] = useState(0);

  return (
    <div>
      {[1,2,3,4,5].map((star) => (
        <span key={star} onClick={()=>setRating(star)}>
          {star <= rating ? "⭐" : "☆"}
        </span>
      ))}
    </div>
  );
}