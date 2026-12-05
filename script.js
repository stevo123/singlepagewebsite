const form = document.getElementById("contact");
const message = document.getElementById("new_recommendation");
const recommendations = document.getElementById("all_recommendations");
const status = document.getElementById("recommendation-status");

message.addEventListener("input", () => {
  message.setCustomValidity("");
  status.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = message.value.trim();
  if (!text) {
    message.setCustomValidity("Enter a recommendation before submitting.");
    message.reportValidity();
    return;
  }

  const recommendation = document.createElement("blockquote");
  recommendation.className = "recommendation";
  recommendation.textContent = text;
  recommendations.append(recommendation);

  form.reset();
  status.textContent = "Thanks for leaving a recommendation!";
});
