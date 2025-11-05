let categories = [];

function updateGrandTotal() {
  const total = categories.reduce((sum, c) => sum + c.total, 0);
  document.getElementById("grandTotal").textContent = total.toFixed(2);
}

function renderCategories() {
  const container = document.getElementById("categories");
  container.innerHTML = "";

  categories.forEach((cat, idx) => {
    const div = document.createElement("div");
    div.className = "category";

    div.innerHTML = `
      <h3>${cat.name} 
        <span class="category-total">${cat.total.toFixed(2)} $</span>
      </h3>
      <div class="expense-form">
        <input type="text" placeholder="Item name" class="itemName${idx}">
        <input type="number" placeholder="Amount" class="itemAmount${idx}">
        <button class="btnAddItem" data-index="${idx}">Add</button>
      </div>
      <div id="itemList${idx}"></div>
    `;

    container.appendChild(div);
    renderItems(idx);
  });

  document.querySelectorAll(".btnAddItem").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const i = e.target.getAttribute("data-index");
      const name = document.querySelector(`.itemName${i}`).value.trim();
      const amount = parseFloat(document.querySelector(`.itemAmount${i}`).value);
      if (!name || isNaN(amount)) {
        alert("Please enter valid item and amount!");
        return;
      }

      categories[i].items.push({ name, amount });
      categories[i].total += amount;
      renderCategories();
      updateGrandTotal();
    })
  );
}

function renderItems(i) {
  const list = document.getElementById(`itemList${i}`);
  list.innerHTML = "";

  categories[i].items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "expense-item";
    div.innerHTML = `<span>${item.name}</span><span>$${item.amount.toFixed(2)}</span>`;
    list.appendChild(div);
  });
}

document.getElementById("btnAddCategory").addEventListener("click", () => {
  const name = document.getElementById("categoryName").value.trim();
  if (!name) {
    alert("Please enter a category name!");
    return;
  }

  if (categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
    alert("Category already exists!");
    return;
  }

  categories.push({ name, items: [], total: 0 });
  document.getElementById("categoryName").value = "";
  renderCategories();
  updateGrandTotal();
});
