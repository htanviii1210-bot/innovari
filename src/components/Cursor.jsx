import { useEffect } from "react";
import "./Cursor.css";

function Cursor() {
  useEffect(() => {
    const cursor = document.querySelector(".cursor");

    const moveCursor = (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";

      const sparkle = document.createElement("span");
      sparkle.className = "sparkle";

      sparkle.style.left = e.clientX + "px";
      sparkle.style.top = e.clientY + "px";

      document.body.appendChild(sparkle);

      setTimeout(() => {
        sparkle.remove();
      }, 600);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return <div className="cursor"></div>;
}

export default Cursor;