const scenes = {
  main: {
    text: "The study is filled with dust. A heavy wooden door stands locked. There is a desk and an old painting.",
    bg: "#2c3e50", // In a real game, use: "url('main_room.jpg')"
    hotspots: [
      {
        id: "desk",
        top: "250px",
        left: "100px",
        width: "200px",
        height: "100px",
        target: "desk",
      },
      {
        id: "painting",
        top: "80px",
        left: "350px",
        width: "120px",
        height: "150px",
        target: "painting",
      },
      {
        id: "door",
        top: "150px",
        left: "600px",
        width: "100px",
        height: "250px",
        target: "door",
      },
    ],
  },
  desk: {
    text: "An old desk. There is a locked metal box here.",
    bg: "#34495e",
    hotspots: [
      {
        id: "box",
        top: "180px",
        left: "300px",
        width: "150px",
        height: "80px",
        target: "box",
      },
    ],
  },
  painting: {
    text: "A portrait of a man holding a watch. The hands are set to 4:00.",
    bg: "#5d4037",
    hotspots: [],
  },
};

let gameState = {
  currentView: "main",
  inventory: [],
  hasKey: false,
  boxUnlocked: false,
};

const sceneImage = document.getElementById("scene-image");
const hotspotLayer = document.getElementById("hotspots-container");
const messageLog = document.getElementById("message-display");
const backBtn = document.getElementById("back-btn");
const itemSlots = document.getElementById("item-slots");

function renderScene(viewKey) {
  const scene = scenes[viewKey];
  gameState.currentView = viewKey;

  // Update Visuals
  sceneImage.style.backgroundColor = scene.bg;
  messageLog.innerText = scene.text;

  // Show/Hide Back Button
  backBtn.classList.toggle("hidden", viewKey === "main");

  // Clear and Redraw Hotspots
  hotspotLayer.innerHTML = "";
  scene.hotspots.forEach((spot) => {
    const div = document.createElement("div");
    div.className = "hotspot";
    div.style.top = spot.top;
    div.style.left = spot.left;
    div.style.width = spot.width;
    div.style.height = spot.height;
    div.onclick = () => handleInteraction(spot.target);
    hotspotLayer.appendChild(div);
  });
}

function handleInteraction(target) {
  if (target === "box") {
    if (!gameState.boxUnlocked) {
      const code = prompt("The box has a 4-digit combination lock:");
      if (code === "0400") {
        alert("The box clicks open! You found a Rusty Key.");
        gameState.boxUnlocked = true;
        addToInventory("🗝️");
        gameState.hasKey = true;
      } else {
        messageLog.innerText =
          "That code didn't work. Look for a clue in the room.";
      }
    } else {
      messageLog.innerText = "The box is empty now.";
    }
  } else if (target === "door") {
    if (gameState.hasKey) {
      messageLog.innerText =
        "You use the key. The door creaks open... YOU ESCAPED!";
      hotspotLayer.innerHTML = ""; // Game Over
    } else {
      messageLog.innerText = "The door is locked tight. I need a key.";
    }
  } else {
    renderScene(target);
  }
}

function addToInventory(icon) {
  const div = document.createElement("div");
  div.className = "inventory-item";
  div.innerText = icon;
  itemSlots.appendChild(div);
}

backBtn.onclick = () => renderScene("main");

// Start Game
renderScene("main");
