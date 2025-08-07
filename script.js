// Menu Data
const menuItems = [
  {
    id: 1,
    name: "Bruschetta",
    description: "Toasted bread topped with tomatoes, garlic, and fresh basil",
    price: 180,
    category: "starters",
    image:
      "https://images.unsplash.com/photo-1481931098730-318b6f776db0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 2,
    name: "Caesar Salad",
    description:
      "Romaine lettuce, croutons, parmesan cheese with Caesar dressing",
    price: 220,
    category: "starters",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 3,
    name: "Margherita Pizza",
    description: "Classic pizza with tomato sauce, mozzarella, and basil",
    price: 320,
    category: "mains",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 4,
    name: "Pasta Carbonara",
    description: "Spaghetti with creamy egg sauce, pancetta, and parmesan",
    price: 280,
    category: "mains",
    image:
      "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 5,
    name: "Grilled Salmon",
    description: "Fresh salmon fillet with lemon butter sauce and vegetables",
    price: 450,
    category: "mains",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    description:
      "Warm chocolate cake with a molten center, served with vanilla ice cream",
    price: 200,
    category: "desserts",
    image:
      "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 7,
    name: "Tiramisu",
    description:
      "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream",
    price: 220,
    category: "desserts",
    image:
      "https://images.unsplash.com/photo-1562003389-9023037b7a81?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 8,
    name: "Mojito",
    description: "Refreshing cocktail with rum, mint, lime, sugar and soda",
    price: 250,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 9,
    name: "Fresh Orange Juice",
    description: "Freshly squeezed orange juice",
    price: 120,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 10,
    name: "Mineral Water",
    description: "500ml bottled mineral water",
    price: 60,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  },
];

// Check which page we're on
const isAdminPage = document.querySelector(".admin-container") !== null;

// Initialize the appropriate page
if (isAdminPage) {
  initAdminPage();
} else {
  initMenuPage();
}

function initMenuPage() {
  // DOM Elements
  const menuItemsContainer = document.getElementById("menuItems");
  const orderItemsContainer = document.getElementById("orderItems");
  const orderTotalElement = document.getElementById("orderTotal");
  const placeOrderBtn = document.getElementById("placeOrderBtn");
  const tableNumberSelect = document.getElementById("tableNumber");
  const categoryButtons = document.querySelectorAll(".category-btn");
  const cartButton = document.getElementById("cartButton");
  const cartCount = document.getElementById("cartCount");
  const orderSidebar = document.getElementById("orderSidebar");
  const closeSidebar = document.getElementById("closeSidebar");
  const orderAlert = document.getElementById("orderAlert");

  // State
  let order = {
    items: [],
    tableNumber: null,
    total: 0,
  };

  // Initialize the menu
  renderMenuItems(menuItems);

  // Event Listeners
  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      categoryButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      const category = button.dataset.category;
      filterMenuItems(category);
    });
  });

  tableNumberSelect.addEventListener("change", (e) => {
    order.tableNumber = e.target.value;
    updatePlaceOrderButton();
  });

  cartButton.addEventListener("click", () => {
    orderSidebar.classList.add("active");
  });

  closeSidebar.addEventListener("click", () => {
    orderSidebar.classList.remove("active");
  });

  placeOrderBtn.addEventListener("click", placeOrder);

  // Functions
  function renderMenuItems(items) {
    menuItemsContainer.innerHTML = "";

    items.forEach((item) => {
      const menuItemElement = document.createElement("div");
      menuItemElement.className = "menu-item";
      menuItemElement.dataset.id = item.id;
      menuItemElement.dataset.category = item.category;

      menuItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="item-image">
                <div class="item-details">
                    <h3 class="item-name">${item.name}</h3>
                    <p class="item-description">${item.description}</p>
                    <div class="item-footer">
                        <span class="item-price">₹${item.price.toFixed(
                          2
                        )}</span>
                        <div class="quantity-controls">
                            <button class="quantity-btn minus" data-id="${
                              item.id
                            }">-</button>
                            <span class="quantity-value" data-id="${
                              item.id
                            }">0</span>
                            <button class="quantity-btn plus" data-id="${
                              item.id
                            }">+</button>
                        </div>
                    </div>
                </div>
            `;

      menuItemsContainer.appendChild(menuItemElement);
    });

    document.querySelectorAll(".quantity-btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        const itemId = parseInt(button.dataset.id);
        const isPlus = button.classList.contains("plus");
        updateOrder(itemId, isPlus);
      });
    });
  }

  function filterMenuItems(category) {
    if (category === "all") {
      renderMenuItems(menuItems);
      return;
    }
    const filteredItems = menuItems.filter(
      (item) => item.category === category
    );
    renderMenuItems(filteredItems);
  }

  function updateOrder(itemId, isPlus) {
    const menuItem = menuItems.find((item) => item.id === itemId);
    const orderItemIndex = order.items.findIndex((item) => item.id === itemId);

    if (isPlus) {
      if (orderItemIndex === -1) {
        order.items.push({
          id: menuItem.id,
          name: menuItem.name,
          price: menuItem.price,
          quantity: 1,
        });
      } else {
        order.items[orderItemIndex].quantity++;
      }
    } else {
      if (orderItemIndex !== -1) {
        if (order.items[orderItemIndex].quantity > 1) {
          order.items[orderItemIndex].quantity--;
        } else {
          order.items.splice(orderItemIndex, 1);
        }
      }
    }

    updateQuantityDisplay(itemId);
    updateOrderSummary();
    updatePlaceOrderButton();
    updateCartCount();
  }

  function updateQuantityDisplay(itemId) {
    const quantityValueElement = document.querySelector(
      `.quantity-value[data-id="${itemId}"]`
    );
    const orderItem = order.items.find((item) => item.id === itemId);
    quantityValueElement.textContent = orderItem ? orderItem.quantity : "0";
  }

  function updateOrderSummary() {
    order.total = order.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    if (order.items.length === 0) {
      orderItemsContainer.innerHTML =
        '<p class="empty-order">No items added yet</p>';
    } else {
      orderItemsContainer.innerHTML = "";
      order.items.forEach((item) => {
        const orderItemElement = document.createElement("div");
        orderItemElement.className = "order-item";
        orderItemElement.innerHTML = `
                    <span class="order-item-name">${
                      item.name
                    } <span class="order-item-quantity">x${
          item.quantity
        }</span></span>
                    <span class="order-item-price">₹${(
                      item.price * item.quantity
                    ).toFixed(2)}</span>
                `;
        orderItemsContainer.appendChild(orderItemElement);
      });
    }

    orderTotalElement.textContent = `₹${order.total.toFixed(2)}`;
  }

  function updatePlaceOrderButton() {
    placeOrderBtn.disabled = order.items.length === 0 || !order.tableNumber;
  }

  function updateCartCount() {
    const totalItems = order.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
    cartCount.textContent = totalItems;
    cartButton.style.display = totalItems > 0 ? "flex" : "none";
  }

  function placeOrder() {
    if (order.items.length === 0 || !order.tableNumber) return;

    const orderToSend = {
      tableNumber: order.tableNumber,
      items: order.items,
      total: order.total,
      status: "pending",
      time: new Date().toISOString(),
    };

    saveOrder(orderToSend);
    showOrderAlert();
    resetOrder();
  }

  function saveOrder(order) {
    // Get existing orders or initialize empty array
    let orders = JSON.parse(localStorage.getItem("restaurantOrders")) || [];

    // Add date information for better filtering
    const orderDate = new Date(order.time);
    order.day = orderDate.getDate();
    order.month = orderDate.getMonth() + 1; // Months are 0-indexed
    order.year = orderDate.getFullYear();
    order.week = getWeekNumber(orderDate);

    orders.push(order);
    localStorage.setItem("restaurantOrders", JSON.stringify(orders));
  }

  function getWeekNumber(date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  }

  function showOrderAlert() {
    orderAlert.style.display = "block";
    setTimeout(() => {
      orderAlert.style.display = "none";
    }, 3000);
  }

  function resetOrder() {
    order = {
      items: [],
      tableNumber: null,
      total: 0,
    };

    document.querySelectorAll(".quantity-value").forEach((el) => {
      el.textContent = "0";
    });

    orderItemsContainer.innerHTML =
      '<p class="empty-order">No items added yet</p>';
    orderTotalElement.textContent = "₹0.00";
    tableNumberSelect.value = "";
    updateCartCount();
    orderSidebar.classList.remove("active");
    updatePlaceOrderButton();
  }
}

function initAdminPage() {
  // DOM Elements
  const ordersList = document.getElementById("ordersList");
  const refreshButton = document.getElementById("refreshOrders");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const orderDetailModal = document.getElementById("orderDetailModal");
  const closeModalButton = document.getElementById("closeModal");
  const statusActionButtons = document.querySelectorAll(".status-btn");
  const timePeriodSelect = document.getElementById("timePeriod");

  // State
  let currentFilter = "all";
  let currentOrderId = null;
  let orders = JSON.parse(localStorage.getItem("restaurantOrders")) || [];
  let ordersChart = null;

  // Initialize
  loadOrders();

  // Event Listeners
  refreshButton.addEventListener("click", loadOrders);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      currentFilter = button.dataset.status;
      loadOrders();
    });
  });

  closeModalButton.addEventListener("click", () => {
    orderDetailModal.style.display = "none";
  });

  statusActionButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const newStatus = e.target.dataset.status;
      console.log(currentOrderId);

      updateOrderStatus(currentOrderId, newStatus);
    });
  });

  timePeriodSelect.addEventListener("change", loadOrders);

  // Real-time updates (check for new orders every 5 seconds)
  // setInterval(loadOrders, 5000);

  // Functions
  function loadOrders() {
    const timePeriod = timePeriodSelect.value;
    let allOrders = JSON.parse(localStorage.getItem("restaurantOrders")) || [];

    // Filter orders based on selected time period
    const filteredOrders = filterOrdersByTime(allOrders, timePeriod);

    // Filter by status if not 'all'
    let statusFilteredOrders = filteredOrders;
    if (currentFilter !== "all") {
      statusFilteredOrders = filteredOrders.filter(
        (order) => order.status === currentFilter
      );
    }

    statusFilteredOrders.sort((a, b) => new Date(b.time) - new Date(a.time));

    updateStats(filteredOrders);
    renderOrders(statusFilteredOrders);
    updateChart(filteredOrders);
  }

  function filterOrdersByTime(orders, period) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    return orders.filter((order) => {
      const orderDate = new Date(order.time);
      const orderDay = new Date(
        orderDate.getFullYear(),
        orderDate.getMonth(),
        orderDate.getDate()
      );

      switch (period) {
        case "today":
          return orderDay.getTime() === today.getTime();
        case "yesterday":
          const yesterday = new Date(today);
          yesterday.setDate(yesterday.getDate() - 1);
          return orderDay.getTime() === yesterday.getTime();
        case "thisWeek":
          const weekStart = new Date(today);
          weekStart.setDate(weekStart.getDate() - weekStart.getDay());
          return orderDate >= weekStart;
        case "lastWeek":
          const lastWeekStart = new Date(today);
          lastWeekStart.setDate(
            lastWeekStart.getDate() - lastWeekStart.getDay() - 7
          );
          const lastWeekEnd = new Date(lastWeekStart);
          lastWeekEnd.setDate(lastWeekStart.getDate() + 6);
          return orderDate >= lastWeekStart && orderDate <= lastWeekEnd;
        case "thisMonth":
          return (
            orderDate.getMonth() === now.getMonth() &&
            orderDate.getFullYear() === now.getFullYear()
          );
        case "lastMonth":
          const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
          const lastMonthYear =
            now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
          return (
            orderDate.getMonth() === lastMonth &&
            orderDate.getFullYear() === lastMonthYear
          );
        case "thisYear":
          return orderDate.getFullYear() === now.getFullYear();
        default:
          return true;
      }
    });
  }

  function updateStats(orders) {
    document.getElementById("totalOrders").textContent = orders.length;
    document.getElementById("pendingOrders").textContent = orders.filter(
      (o) => o.status === "pending"
    ).length;
    document.getElementById("completedOrders").textContent = orders.filter(
      (o) => o.status === "completed"
    ).length;

    // Calculate total revenue
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    document.getElementById("revenue").textContent = `₹${revenue.toFixed(2)}`;
  }

  function renderOrders(ordersToRender) {
    if (ordersToRender.length === 0) {
      ordersList.innerHTML = '<p class="no-orders">No orders found</p>';
      return;
    }

    ordersList.innerHTML = "";

    ordersToRender.forEach((order, index) => {
      const orderElement = document.createElement("div");
      orderElement.className = "order-card";
      orderElement.dataset.id = index;

      const totalItems = order.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );

      orderElement.innerHTML = `
                <div class="order-card-header">
                    <span class="order-table">Table ${order.tableNumber}</span>
                    <span class="order-time">${new Date(
                      order.time
                    ).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}</span>
                </div>
                <span class="order-status status-${
                  order.status
                }">${formatStatus(order.status)}</span>
                <div class="order-items-preview">
                    ${order.items
                      .slice(0, 2)
                      .map(
                        (item) => `
                        <div class="order-item-preview">
                            <span>${item.name} x${item.quantity}</span>
                            <span>₹${(item.price * item.quantity).toFixed(
                              2
                            )}</span>
                        </div>
                    `
                      )
                      .join("")}
                    ${
                      order.items.length > 2
                        ? `<p>+ ${order.items.length - 2} more items</p>`
                        : ""
                    }
                </div>
                <div class="order-total-preview">
                    <p>Total: ₹${order.total.toFixed(2)}</p>
                </div>
            `;

      orderElement.addEventListener("click", () => {
        showOrderDetails(order, index);
      });

      ordersList.appendChild(orderElement);
    });
  }

  function formatStatus(status) {
    const statusMap = {
      pending: "Pending",
      preparing: "Preparing",
      ready: "Ready to Serve",
      completed: "Completed",
    };
    return statusMap[status] || status;
  }

  function showOrderDetails(order, orderIndex) {
    document.getElementById("modalTableNumber").textContent = order.tableNumber;
    document.getElementById("modalOrderTime").textContent = new Date(
      order.time
    ).toLocaleString();
    document.getElementById("modalOrderStatus").textContent = formatStatus(
      order.status
    );
    document.getElementById(
      "modalOrderStatus"
    ).className = `status-${order.status}`;
    document.getElementById(
      "modalOrderTotal"
    ).textContent = `₹${order.total.toFixed(2)}`;

    const orderItemsContainer = document.getElementById("modalOrderItems");
    orderItemsContainer.innerHTML = "";

    order.items.forEach((item) => {
      const itemElement = document.createElement("div");
      itemElement.className = "modal-order-item";
      itemElement.innerHTML = `
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${(item.price * item.quantity).toFixed(2)}</span>
            `;
      orderItemsContainer.appendChild(itemElement);
    });

    currentOrderId = orderIndex;
    orderDetailModal.style.display = "flex";
  }

  function updateOrderStatus(orderIndex, newStatus) {
    // if (orderIndex === null || orderIndex < 0 || orderIndex >= orders.length)
    //   return;

    console.log("am inside", orderIndex);

    orders[orderIndex].status = newStatus;
    console.log(orders);
    localStorage.setItem("restaurantOrders", JSON.stringify(orders));
    loadOrders();
    orderDetailModal.style.display = "none";
  }

  function updateChart(orders) {
    const timePeriod = timePeriodSelect.value;
    const ctx = document.getElementById("ordersChart").getContext("2d");

    // Destroy previous chart if exists
    if (ordersChart) {
      ordersChart.destroy();
    }

    // Prepare chart data based on time period
    let labels = [];
    let data = [];
    let revenueData = [];

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (timePeriod === "today") {
      // Group by hour
      for (let i = 0; i < 24; i++) {
        labels.push(`${i}:00`);
        const hourOrders = orders.filter((o) => {
          const h = new Date(o.time).getHours();
          return h === i;
        });
        data.push(hourOrders.length);
        revenueData.push(hourOrders.reduce((sum, o) => sum + o.total, 0));
      }
    } else if (timePeriod === "thisWeek") {
      // Group by day of week
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const weekStart = new Date(today);
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());

      for (let i = 0; i < 7; i++) {
        const day = new Date(weekStart);
        day.setDate(day.getDate() + i);
        labels.push(days[day.getDay()]);

        const dayOrders = orders.filter((o) => {
          const orderDate = new Date(o.time);
          return (
            orderDate.getDate() === day.getDate() &&
            orderDate.getMonth() === day.getMonth() &&
            orderDate.getFullYear() === day.getFullYear()
          );
        });

        data.push(dayOrders.length);
        revenueData.push(dayOrders.reduce((sum, o) => sum + o.total, 0));
      }
    } else if (timePeriod === "thisMonth") {
      // Group by day of month
      const daysInMonth = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        0
      ).getDate();

      for (let i = 1; i <= daysInMonth; i++) {
        labels.push(`Day ${i}`);
        const dayOrders = orders.filter((o) => {
          const d = new Date(o.time).getDate();
          return d === i;
        });
        data.push(dayOrders.length);
        revenueData.push(dayOrders.reduce((sum, o) => sum + o.total, 0));
      }
    } else if (timePeriod === "thisYear") {
      // Group by month
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      for (let i = 0; i < 12; i++) {
        labels.push(months[i]);
        const monthOrders = orders.filter((o) => {
          const m = new Date(o.time).getMonth();
          return m === i;
        });
        data.push(monthOrders.length);
        revenueData.push(monthOrders.reduce((sum, o) => sum + o.total, 0));
      }
    }

    // Create chart
    ordersChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Number of Orders",
            data: data,
            backgroundColor: "rgba(54, 162, 235, 0.5)",
            borderColor: "rgba(54, 162, 235, 1)",
            borderWidth: 1,
          },
          {
            label: "Revenue (₹)",
            data: revenueData,
            backgroundColor: "rgba(75, 192, 192, 0.5)",
            borderColor: "rgba(75, 192, 192, 1)",
            borderWidth: 1,
            type: "line",
            yAxisID: "y1",
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: "Number of Orders",
            },
          },
          y1: {
            position: "right",
            beginAtZero: true,
            title: {
              display: true,
              text: "Revenue (₹)",
            },
            grid: {
              drawOnChartArea: false,
            },
          },
        },
      },
    });
  }
}
