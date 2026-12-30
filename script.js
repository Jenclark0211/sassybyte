const sassySlogans = {
  Sunday: {
    title: "Snoozy Sunday",
    quote: "System entering fluff mode. Dust bath complete, hay replenished, tiny paws resting. Stay Sassy, Stay Kind, and Recharge Those Whiskers!"
  },
  Monday: {
    title: "Monday Munchies",
    quote: "First, we nibble. Then, we debug. Finally, we demand more treats! Stay Sassy, Stay Kind, and Keep Those Tiny Paws Typing!"
  },
  Tuesday: {
    title: "Dust Bath Debugging",
    quote: "Got bugs? Roll in some dust, shake off the errors, and fluff up your functions! Stay Sassy, Stay Kind, and Keep Your Code Squeaky Clean!"
  },
  Wednesday: {
    title: "Whisker Wisdom",
    quote: "Trust your whiskers, follow your curiosity, and remember: even tiny paws can make BIG commits! Stay Sassy, Stay Kind, and Keep Exploring!"
  },
  Thursday: {
    title: "Thumpin' Thursday",
    quote: "ERROR 404: Treats Not Found! Initiating emergency foot-thump protocol. Stay Sassy, Stay Kind, and Never Settle for Empty Snack Bowls!"
  },
  Friday: {
    title: "Popcorn Friday",
    quote: "Code compiled successfully! Initiating celebratory popcorn jumps in 3...2...1! Stay Sassy, Stay Kind, and Bounce Beyond Your Limits!"
  },
  Saturday: {
    title: "Sassy's Sandbox",
    quote: "Warning: Chinchilla zoomies detected! Tabs open, whiskers twitching, and absolutely ZERO plans to behave. Stay Sassy, Stay Kind, and Code a Little Wild!"
  }
};
const captionEl = document.getElementById("caption");
const gifEl = document.getElementById("mascotGif");
const selector = document.getElementById("daySelector");

// Initialize to today if possible
const todayName = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
if (sassyWeek[todayName]) {
  selector.value = todayName;
} else {
  selector.value = "Sunday";
}

updateDay(selector.value);

selector.addEventListener("change", (e) => {
  updateDay(e.target.value);
});

function updateDay(day) {
  const data = sassyWeek[day];
  titleEl.textContent = `${day} ${data.theme.includes(day) ? "" : ""}`.trim() || day;
  themeEl.textContent = data.theme;
  captionEl.textContent = data.caption;

  // Handle optional image
  if (data.gif && data.gif.length > 0) {
    gifEl.src = data.gif;
    gifEl.alt = `Sassy the Chinchilla — ${day}`;
    gifEl.style.display = "inline-block";
  } else {
    gifEl.src = "";
    gifEl.alt = "Sassy the Chinchilla";
    gifEl.style.display = "none";
  }

  // Set ARIA for clarity
  selector.setAttribute("aria-activedescendant", day);
}

document.addEventListener("DOMContentLoaded", () => {
  const selector = document.querySelector("#day-select");
  const title = document.querySelector("#slogan-title");
  const quote = document.querySelector("#slogan-text");

  if (!selector || !title || !quote) {
    console.error("Sassy's Daily Byte: HTML elements not found.");
    return;
  }

  function updateSassySlogan() {
    const day = selector.value;
    const slogan = sassySlogans[day];

    if (!slogan) return;

    title.textContent = slogan.title;
    quote.textContent = slogan.quote;
  }

  selector.addEventListener("change", updateSassySlogan);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long"
  });

  selector.value = today;
  updateSassySlogan();
});
