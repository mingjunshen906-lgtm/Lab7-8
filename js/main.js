// Lab 7 &8: Campus Cafe page (index.html). Test after each step.

// If you use an AI tool, describe how you used it in a comment here.
// AI assistance: I used ChatGPT to help draft, explain,review, and debug the JavaScript code based on the lecture materials.



// PART B: CHANGE THE PAGE
// Change the page heading.
const heading = document.querySelector("#pageTitle");
heading.textContent = "Lillian's Campus Cafe";

// Select the note and its button.
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Show or hide the welcome note.
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");

  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});
// Switch between light and dark mode.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;

  const goDark = root.getAttribute("data-bs-theme") !== "dark";

  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");

  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";

  themeBtn.setAttribute("aria-pressed", goDark);
});
// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.

// Return a price label based on the item price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}


// - cardHTML(item): returns the HTML for one card.
// (col-12 md:col-6 lg:col-4, card h-100, card-body).

// Create HTML for one menu card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">
          <h3 class="card-title">${item.title}</h3>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <button type="button"
            class="btn-solid theme-primary save-btn"
            data-id="${item.id}"
            aria-pressed="false">Save</button>
        </div>
      </div>
    </div>
  `;
}


// Display all menu cards.
const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");



// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.

// Select the saved counter.
const savedCount = document.querySelector("#savedCount");
let saved = 0;

// Handle clicks on all Save buttons.
tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");

  if (!btn) {
    return;
  }

  const isSaved = btn.classList.toggle("is-saved");

  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

  saved = isSaved ? saved + 1 : saved - 1;

  savedCount.textContent = saved;
});
//   #savedCount always shows how many items are saved.

