// Import React hooks
import { useState, useEffect } from "react";

// Import formatting function from date-fns
import { format } from "date-fns";

import "./App.css";

function App() {

  // Store the current time in state
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update the time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1>Dynamic Color Clock</h1>

      {/* Render formatted date and time */}
      <p className="clock-time">
        {format(currentTime, "EEEE, MMMM do yyyy - hh:mm:ss a")}
      </p>
    </div>
  );
}

export default App;