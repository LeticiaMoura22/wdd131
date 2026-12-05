// Product Review form: fills the product list from the products array
// and stops the install date from going past today.
const productSelect = document.getElementById("product");
const installDate = document.getElementById("install-date");

function productOptionTemplate(product) {
  return `<option value="${product.id}">${product.name}</option>`;
}

function populateProducts() {
  const options = products.map(productOptionTemplate).join("");
  productSelect.insertAdjacentHTML("beforeend", options);
}

function limitInstallDateToToday() {
  // A product cannot be installed in the future.
  installDate.max = new Date().toISOString().split("T")[0];
}

populateProducts();
limitInstallDateToToday();
