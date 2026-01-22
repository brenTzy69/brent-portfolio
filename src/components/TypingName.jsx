import { useEffect, useState } from "react";

function TypingName() {
  const text = "Brent Perginan Oclarit";
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(typing);
    }, 100);
    return () => clearInterval(typing);
  }, []);

  return <h1>{display}</h1>;
}

export default TypingName;
