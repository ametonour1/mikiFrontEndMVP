console.log("🐶 Inject.js loaded — Mascot should appear!");

// Avoid injecting twice
if (document.getElementById("miki-mascot")) {
  console.log("Mascot already exists.");
} else {
  // Create mascot container
  const mascot = document.createElement("div");
  mascot.id = "miki-mascot";
  mascot.innerHTML = `
    <div id="miki-bubble">Hi, I'm Miki! 🐶</div>
    <div id="miki-dog">🐕</div>
  `;

  // Style
  const style = document.createElement("style");
  style.innerHTML = `
    #miki-mascot {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 999999999;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: grab;
      user-select: none;
    }

    #miki-dog {
      font-size: 60px;
      animation: miki-bounce 1.2s infinite ease-in-out;
    }

    @keyframes miki-bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    #miki-bubble {
      background: white;
      padding: 10px;
      border-radius: 10px;
      margin-bottom: 8px;
      font-size: 14px;
      color: black; 
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      animation: fade-in 0.6s ease forwards;
    }

    @keyframes fade-in {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;

  document.body.appendChild(style);
  document.body.appendChild(mascot);

  console.log("🐶 Mascot injected!");

  // Make draggable
  let active = false, currentX, currentY, initialX, initialY;

  const dragStart = (e) => {
    active = true;
    mascot.style.cursor = "grabbing";

    initialX = e.clientX - (mascot.offsetLeft);
    initialY = e.clientY - (mascot.offsetTop);
  };

  const drag = (e) => {
    if (!active) return;

    e.preventDefault();

    currentX = e.clientX - initialX;
    currentY = e.clientY - initialY;

    mascot.style.left = currentX + "px";
    mascot.style.top = currentY + "px";
    mascot.style.bottom = "auto";
    mascot.style.right = "auto";
  };

  const dragEnd = () => {
    active = false;
    mascot.style.cursor = "grab";
  };

  mascot.addEventListener("mousedown", dragStart);
  window.addEventListener("mousemove", drag);
  window.addEventListener("mouseup", dragEnd);
}
