const productsContainer =
  document.getElementsByClassName("products-container")[0];
const usersContainer = document.getElementsByClassName("users-container")[0];
const ordersContainer = document.getElementsByClassName("orders-container")[0];

fetchData("products");
fetchData("orders");
fetchData("users");

async function fetchData(endpoint) {
  try {
    const response = await fetch(`http://localhost:3000/${endpoint}`);

    const data = await response.json();

    if (endpoint === "products")
      data.forEach((data) =>
        showDataOnScreen(data.product_name, productsContainer)
      );
    if (endpoint === "orders")
      data.forEach((data) => showDataOnScreen(data.order_id, ordersContainer));
    if (endpoint === "users")
      data.forEach((data) => showDataOnScreen(data.user_name, usersContainer));
  } catch (err) {
    console.log(err.message);
  }
}

function showDataOnScreen(data, div) {
  const p = document.createElement("p");

  p.innerText = data;

  div.appendChild(p);
}
