const scenes = {
  0: {
    title: "Stardew Companion",
    text: "A cozy day in Pelican Town…",
    buttons: [{ label: "▶ Start Day", next: 1 }]
  },
  1: {
    title: "",
    text: "You wake up in your farmhouse.\nThe sunlight feels warm, and today feels… important.",
    buttons: [{ label: "Continue", next: 2 }]
  },
  2: {
    title: "",
    text: "Jaber walks over, smiling.\n\n“Hey! I was hoping I’d run into you today.”\n“I’ve been meaning to ask you something…”",
    buttons: [
      { label: "Christina: What’s up?", next: 3 },
      { label: "Christina: I’m listening 😊", next: 3 }
    ]
  },
  3: {
    title: "",
    text: "Jaber takes a deep breath…\n\nWill you be my Valentine? 💖",
    buttons: [
      { label: "Christina: 🌸 Yes", next: 4 },
      { label: "Christina: 🌸 Yes (Absolutely)", next: 4 }
    ]
  },
  4: {
    title: "",
    text: "💕 Heart Event Complete!\n\nYou gave Christina a bouquet.\n\nRelationship Status Updated.",
    buttons: [{ label: "Replay Day", next: 0 }],
    hearts: true
  }
};

let currentScene = 0;
let typing = false;

function loadScene(id) {
  const scene = scenes[id];
  currentScene = id;
  document.getElementById("title").innerText = scene.title || "";
  typeText(scene.text, () => {
    renderButtons(scene.buttons);
    if (scene.hearts) {
      document.getElementById("hearts").classList.remove("hidden");
    } else {
      document.getElementById("hearts").classList.add("hidden");
    }
  });
}

function typeText(text, callback) {
  const el = document.getElementById("dialogueText");
  const btns = document.getElementById("buttons");

  el.textContent = "";
  btns.innerHTML = "";

  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;

    if (i >= text.length) {
      clearInterval(interval);
      callback();
    }
  }, 45);
}


function renderButtons(buttons) {
  const container = document.getElementById("buttons");
  buttons.forEach(b => {
    const btn = document.createElement("button");
    btn.innerText = b.label;
    btn.onclick = () => loadScene(b.next);
    container.appendChild(btn);
  });
}

window.onload = () => {
  const music = document.getElementById("bgMusic");

  // Start volume at 0 for fade-in
  music.volume = 0;

  document.body.addEventListener("click", () => {
    music.play();

    let vol = 0;
    const fade = setInterval(() => {
      vol += 0.02;
      music.volume = Math.min(vol, 0.3);

      if (vol >= 0.3) {
        clearInterval(fade);
      }
    }, 100);

  }, { once: true });

  loadScene(0);
};

