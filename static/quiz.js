
document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector(".quiz-card");
  if (card) card.classList.add("is-ready");

  if (document.querySelector(".celebration")) {
    const layer = document.createElement("div");
    layer.className = "snow-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    for (let i = 0; i < 48; i++) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.textContent = Math.random() > .5 ? "❄" : "•";
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.animationDuration = `${6 + Math.random() * 9}s`;
      flake.style.animationDelay = `${Math.random() * -12}s`;
      flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
      flake.style.fontSize = `${8 + Math.random() * 12}px`;
      layer.appendChild(flake);
    }
  }

  const sportForm = document.querySelector("#sport-form");
  if (sportForm) {
    const lines = {
      Cricket: "Cricket?! Nice try 😏",
      Football: "Not buying it! ☁️",
      Basketball: "That's a tall tale 🏀",
      Tennis: "Love means… try again 🎾"
    };
    sportForm.querySelectorAll("[data-option]").forEach(button => {
      button.addEventListener("click", event => {
        event.preventDefault();
        document.querySelectorAll(".lie-cloud").forEach(node => node.remove());
        const cloud = document.createElement("span");
        cloud.className = "lie-cloud";
        cloud.setAttribute("role", "status");
        if (button.value === "Hockey") {
          cloud.textContent = "I said I knew it! ☁️";
          button.appendChild(cloud);
          button.classList.add("is-picked");
          window.setTimeout(() => sportForm.submit(), 1050);
        } else {
          cloud.textContent = lines[button.value] || "You lie! ☁️";
          button.appendChild(cloud);
          button.classList.add("wrong-choice");
          window.setTimeout(() => {
            cloud.remove();
            button.classList.remove("wrong-choice");
          }, 1900);
        }
      });
    });
  }

  const friendForm = document.querySelector("#friend-form");
  if (friendForm) {
    friendForm.querySelectorAll("[data-friend-option]").forEach(button => {
      button.addEventListener("click", event => {
        if (button.value !== "Sheetal" && button.value !== "Praful") return;
        event.preventDefault();
        document.querySelectorAll(".choice-cloud").forEach(node => node.remove());
        const cloud = document.createElement("span");
        cloud.className = "lie-cloud choice-cloud";
        cloud.setAttribute("role", "status");
        cloud.textContent = "It's your choice, not mine! 😂";
        button.appendChild(cloud);
        button.classList.add("is-picked");
        window.setTimeout(() => friendForm.submit(), 1250);
      });
    });
  }
});
