// Confirmation page: shows the submitted review and counts completed reviews in localStorage.
const REVIEW_COUNT_KEY = "reviewsCompleted";

const params = new URLSearchParams(window.location.search);
const confirmation = document.getElementById("confirmation");
const missingData = document.getElementById("missing-data");
const summary = document.getElementById("review-summary");
const reviewCount = document.getElementById("review-count");

function findProductName(productId) {
  const match = products.find((product) => product.id === productId);
  return match ? match.name : "Unknown product";
}

function ratingLabel(rating) {
  const stars = "&star;".repeat(Number(rating));
  return `${stars} (${rating} of 5)`;
}

// Escape user-typed text before placing it in the page.
function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function summaryTemplate(data) {
  const features = data.features.length > 0 ? escapeHtml(data.features.join(", ")) : "None selected";
  const reviewText = data.review !== "" ? escapeHtml(data.review) : "No written review.";
  const reviewer = data.userName !== "" ? escapeHtml(data.userName) : "Anonymous";

  return `
    <dt>Product</dt>
    <dd>${escapeHtml(findProductName(data.product))}</dd>
    <dt>Overall rating</dt>
    <dd>${ratingLabel(data.rating)}</dd>
    <dt>Date of installation</dt>
    <dd>${escapeHtml(data.installDate)}</dd>
    <dt>Useful features</dt>
    <dd>${features}</dd>
    <dt>Written review</dt>
    <dd>${reviewText}</dd>
    <dt>Reviewer</dt>
    <dd>${reviewer}</dd>
  `;
}

function readSubmission() {
  return {
    product: params.get("product") || "",
    rating: params.get("rating") || "",
    installDate: params.get("installDate") || "",
    features: params.getAll("features"),
    review: (params.get("review") || "").trim(),
    userName: (params.get("userName") || "").trim()
  };
}

function incrementReviewCount() {
  const current = Number(localStorage.getItem(REVIEW_COUNT_KEY)) || 0;
  const updated = current + 1;
  localStorage.setItem(REVIEW_COUNT_KEY, String(updated));
  return updated;
}

function showConfirmation(data) {
  summary.innerHTML = summaryTemplate(data);
  const total = incrementReviewCount();
  const plural = total === 1 ? "" : "s";
  reviewCount.textContent = `You have completed ${total} review${plural} on this device.`;
  confirmation.hidden = false;
  missingData.hidden = true;
}

const submission = readSubmission();

// Only count a review when the form actually sent its required fields.
if (submission.product !== "" && submission.rating !== "" && submission.installDate !== "") {
  showConfirmation(submission);
} else {
  confirmation.hidden = true;
  missingData.hidden = false;
}
