import { useState, useEffect } from "react";

export default function DaysSinceEvent() {
  const eventDate = new Date("2025-05-03"); // change to your event date
  const today = new Date();
  const targetDays = Math.floor((today - eventDate) / (1000 * 60 * 60 * 24));

  const [days, setDays] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2500; // total animation time in ms
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const linearProgress = Math.min(elapsed / duration, 1);
    
      const easedProgress = 1 - Math.pow(1 - linearProgress, 3);
    
      const currentValue = Math.floor(easedProgress * targetDays);
      setDays(currentValue);
    
      if (linearProgress < 1) {
        requestAnimationFrame(animate);
      }
    };
    

    requestAnimationFrame(animate);
  }, [targetDays]);

  return (
    <div className="container">
      <h1 className="limelight-regular">{days}</h1>
      <p className="limelight-regular">days of us!</p>

      <style>
        @import url('https://fonts.googleapis.com/css2?family=Limelight&display=swap');
      </style>
    </div>
    
  );
}
