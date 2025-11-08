// Fetching Real-Time Quotes
async function fetchQuote() {
  try {
    const res = await fetch("https://zenquotes.io/api/random");
    const data = await res.json();
    document.getElementById("quote").textContent = data[0].q + " — " + data[0].a;
  } catch (error) {
    document.getElementById("quote").textContent = "Stay strong, keep fighting ❤️";
  }
}

//for fetching a new quote every 10 seconds
fetchQuote();
setInterval(fetchQuote, 10000);

// Handling form submission
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for reaching out! We'll get back to you soon 💌");
  e.target.reset();
});
