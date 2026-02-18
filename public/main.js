const socket = io();
const productsContainer =
  document.getElementsByClassName("products-container")[0];
const usersContainer = document.getElementsByClassName("users-container")[0];
const ordersContainer = document.getElementsByClassName("orders-container")[0];
const buttonChangeStatus = document.getElementsByClassName("change-status")[0];

fetchData("products");
fetchData("orders");
fetchData("users");

buttonChangeStatus.addEventListener("click", handleClick);

async function handleClick() {
  try {
    const response = await fetch(
      "http://localhost:3000/orders/status/bc1fb7a9-6eef-4934-ba31-08bcbc6f23b0",
      {
        method: "PUT",
      }
    );

    socket.emit("order-status", await response.json());
  } catch (err) {
    console.log(err.message);
  }
}

async function fetchData(endpoint) {
  try {
    const response = await fetch(`http://localhost:3000/${endpoint}`);

    const fetchedData = await response.json();

    if (endpoint === "products")
      fetchedData.forEach((data) =>
        showDataOnScreen(data.product_name, productsContainer)
      );
    if (endpoint === "orders") {
      fetchedData.forEach((data) =>
        showDataOnScreen(data.order_status, ordersContainer)
      );

      socket.emit("global", fetchedData, (response) => console.log(response));

      socket.on(`user_id:${fetchedData[0]}`, (data) => {
        console.log("on user_id: ", data);
      });
    }
    if (endpoint === "users")
      fetchedData.forEach((data) =>
        showDataOnScreen(data.user_name, usersContainer)
      );
  } catch (err) {
    console.log(err.message);
  }
}

function showDataOnScreen(data, div) {
  const p = document.createElement("p");

  p.innerText = data;

  div.appendChild(p);
}
