const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const navToggle = document.querySelector("#navToggle");
const mainNav = document.querySelector("#mainNav");
const authLink = document.querySelector("#authLink");

let state = {
  facilities: [],
  events: [],
  bookings: [],
  summary: null,
  currentUser: JSON.parse(localStorage.getItem("arenangorUser") || "null")
};

const icons = {
  "mini-soccer": "MS",
  futsal: "FS",
  basketball: "BB",
  badminton: "BD",
  tennis: "TN",
  padel: "PD",
  gym: "GY",
  community: "CM"
};

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value || 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }
  return payload;
}

async function loadData() {
  const [facilities, events, bookings, summary] = await Promise.all([
    api("/api/facilities"),
    api("/api/events"),
    api("/api/bookings"),
    api("/api/admin/summary")
  ]);
  state.facilities = facilities;
  state.events = events;
  state.bookings = bookings;
  state.summary = summary;
}

function setUser(user) {
  state.currentUser = user;
  if (user) {
    localStorage.setItem("arenangorUser", JSON.stringify(user));
    authLink.textContent = "Logout";
    authLink.href = "#logout";
  } else {
    localStorage.removeItem("arenangorUser");
    authLink.textContent = "Login";
    authLink.href = "#login";
  }
}

function sectionHeader(kicker, title, body = "") {
  return `
    <div class="section-header">
      <div>
        <div class="section-kicker">${kicker}</div>
        <h2>${title}</h2>
        ${body ? `<p>${body}</p>` : ""}
      </div>
    </div>
  `;
}

function facilityCard(facility, withButton = true) {
  return `
    <article class="card">
      <div class="facility-visual ${facility.image}">${icons[facility.image] || "A"}</div>
      <div class="card-body">
        <div class="pill-row">
          <span class="pill">${facility.category}</span>
          <span class="pill">Capacity ${facility.capacity}</span>
        </div>
        <h3>${facility.name}</h3>
        <p>${facility.description}</p>
        <div class="price">${formatRupiah(facility.pricePerHour)} / hour</div>
        ${withButton ? `<div class="actions"><a class="btn btn-primary" href="#booking?facility=${facility.id}">Book this</a></div>` : ""}
      </div>
    </article>
  `;
}

function renderHome() {
  const topFacilities = state.facilities.slice(0, 6).map(item => facilityCard(item)).join("");
  app.innerHTML = `
    <section class="hero" id="home">
      <div class="hero-content">
        <div class="section-kicker">Sports Arena Jatinangor</div>
        <h1>Arenangor</h1>
        <p>One-stop sports and community hub for students: book courts, join events, stay active, and build your campus circle in one place.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#booking">Book Arena</a>
          <a class="btn btn-secondary" href="#facilities">Explore Facilities</a>
        </div>
      </div>
    </section>
    <div class="stats-strip">
      <div class="stat"><strong>8</strong><span>Sport and community facilities</span></div>
      <div class="stat"><strong>14-35</strong><span>Main target user age range</span></div>
      <div class="stat"><strong>3</strong><span>Booking steps: facility, time, confirm</span></div>
      <div class="stat"><strong>Online</strong><span>Self-service booking system</span></div>
    </div>
    <section class="section">
      ${sectionHeader("Facilities", "Choose how you want to play", "Arenangor combines courts, fitness, and community space for student-friendly activity in Jatinangor.")}
      <div class="grid">${topFacilities}</div>
    </section>
    <section class="section split">
      <div>
        <div class="section-kicker">Value Proposition</div>
        <h2>Built for student rhythm</h2>
        <p>Arenangor answers the main problem from the business plan: limited affordable venues and manual booking. The website makes schedules, prices, and reservations visible from one place.</p>
      </div>
      <div class="panel">
        <h3>Website goals</h3>
        <div class="pill-row">
          <span class="pill">Online booking</span>
          <span class="pill">Transparent pricing</span>
          <span class="pill">Community events</span>
          <span class="pill">Admin management</span>
          <span class="pill">Reports</span>
        </div>
      </div>
    </section>
  `;
}

function renderFacilities() {
  app.innerHTML = `
    <section class="section">
      ${sectionHeader("Facility Catalog", "All arenas in one booking system", "Each facility has a price, category, capacity, and booking action.")}
      <div class="grid">${state.facilities.map(item => facilityCard(item)).join("")}</div>
    </section>
  `;
}

function getQueryValue(key) {
  const hash = location.hash.split("?")[1] || "";
  return new URLSearchParams(hash).get(key);
}

function renderBooking() {
  const selectedFacility = getQueryValue("facility") || state.facilities[0]?.id || "";
  const today = new Date().toISOString().slice(0, 10);
  app.innerHTML = `
    <section class="section">
      ${sectionHeader("Booking", "Reserve your arena", "The flow is simple: choose a facility, select date and time, then submit the booking.")}
      <div class="split">
        <form class="panel" id="bookingForm">
          <div class="form-grid">
            <div class="field">
              <label for="facilityId">Facility</label>
              <select id="facilityId" name="facilityId" required>
                ${state.facilities.map(facility => `<option value="${facility.id}" ${facility.id === selectedFacility ? "selected" : ""}>${facility.name}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="bookingDate">Date</label>
              <input id="bookingDate" name="bookingDate" type="date" value="${today}" required />
            </div>
            <div class="field">
              <label for="startTime">Start time</label>
              <select id="startTime" name="startTime" required>
                ${["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"].map(time => `<option>${time}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="endTime">End time</label>
              <select id="endTime" name="endTime" required>
                ${["10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"].map(time => `<option>${time}</option>`).join("")}
              </select>
            </div>
            <div class="field full">
              <label for="notes">Notes</label>
              <textarea id="notes" name="notes" placeholder="Team name, event needs, or special request"></textarea>
            </div>
          </div>
          <div class="actions">
            <button class="btn btn-primary" type="submit">Submit Booking</button>
            <a class="btn btn-secondary" href="#login">Login as demo</a>
          </div>
        </form>
        <aside class="panel" id="bookingSummary"></aside>
      </div>
    </section>
  `;
  const form = document.querySelector("#bookingForm");
  const summary = document.querySelector("#bookingSummary");
  const updateSummary = () => {
    const facility = state.facilities.find(item => item.id === form.facilityId.value);
    const hours = Math.max(1, Number(form.endTime.value.slice(0, 2)) - Number(form.startTime.value.slice(0, 2)));
    summary.innerHTML = `
      <h3>Booking summary</h3>
      <p>${facility?.name || "Facility"} on ${form.bookingDate.value}</p>
      <div class="pill-row">
        <span class="pill">${form.startTime.value} - ${form.endTime.value}</span>
        <span class="pill">${hours} hour(s)</span>
      </div>
      <h3>${formatRupiah((facility?.pricePerHour || 0) * hours)}</h3>
      <p>Status after submit: pending and unpaid. Admin can confirm it from the admin page.</p>
    `;
  };
  form.addEventListener("change", updateSummary);
  form.addEventListener("submit", submitBooking);
  updateSummary();
}

async function submitBooking(event) {
  event.preventDefault();
  if (!state.currentUser) {
    showToast("Please login first. Demo: member@arenangor.test / password");
    location.hash = "#login";
    return;
  }
  const form = event.currentTarget;
  try {
    await api("/api/bookings", {
      method: "POST",
      body: JSON.stringify({
        userId: state.currentUser.id,
        facilityId: form.facilityId.value,
        bookingDate: form.bookingDate.value,
        startTime: form.startTime.value,
        endTime: form.endTime.value,
        notes: form.notes.value
      })
    });
    showToast("Booking submitted. Admin can confirm it from the dashboard.");
    await loadData();
    location.hash = "#dashboard";
  } catch (error) {
    showToast(error.message);
  }
}

function renderEvents() {
  app.innerHTML = `
    <section class="section">
      ${sectionHeader("Events", "Community programs and promotions", "This page supports the content pillar from the Arenangor business plan: culture, trust, promotion, and inspiration.")}
      <div class="grid">
        ${state.events.map(event => `
          <article class="card">
            <div class="card-body">
              <span class="status">${new Date(event.eventDate).toLocaleDateString("en-GB")}</span>
              <h3>${event.title}</h3>
              <p>${event.description}</p>
              <a class="btn btn-secondary" href="#booking">Book related facility</a>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function userBookings() {
  if (!state.currentUser) return [];
  return state.bookings.filter(booking => booking.userId === state.currentUser.id);
}

function renderDashboard() {
  if (!state.currentUser) {
    renderLogin("Login before opening your dashboard.");
    return;
  }
  const rows = userBookings().map(booking => bookingRow(booking, false)).join("");
  app.innerHTML = `
    <section class="section">
      ${sectionHeader("User Dashboard", `Welcome, ${state.currentUser.name}`, "View your booking history and continue booking facilities.")}
      <div class="summary-grid">
        <div class="summary-card"><span>Total bookings</span><strong>${userBookings().length}</strong></div>
        <div class="summary-card"><span>Role</span><strong>${state.currentUser.role}</strong></div>
        <div class="summary-card"><span>Facilities</span><strong>${state.facilities.length}</strong></div>
        <div class="summary-card"><span>Events</span><strong>${state.events.length}</strong></div>
      </div>
      <div class="panel">
        <div class="section-header">
          <div><h3>My bookings</h3><p>Your reservations and payment status are listed here.</p></div>
          <a class="btn btn-primary" href="#booking">New Booking</a>
        </div>
        ${rows ? `<div class="table-wrap"><table>${bookingTableHead()}<tbody>${rows}</tbody></table></div>` : `<div class="empty-state">No bookings yet. Start with the booking page.</div>`}
      </div>
    </section>
  `;
}

function bookingTableHead() {
  return `
    <thead>
      <tr>
        <th>Facility</th>
        <th>User</th>
        <th>Date</th>
        <th>Time</th>
        <th>Total</th>
        <th>Booking</th>
        <th>Payment</th>
        <th>Action</th>
      </tr>
    </thead>
  `;
}

function bookingRow(booking, adminActions) {
  return `
    <tr>
      <td>${booking.facility?.name || booking.facilityId}</td>
      <td>${booking.user?.name || state.currentUser?.name || "-"}</td>
      <td>${booking.bookingDate}</td>
      <td>${booking.startTime} - ${booking.endTime}</td>
      <td>${formatRupiah(booking.totalPrice)}</td>
      <td><span class="status ${booking.bookingStatus}">${booking.bookingStatus}</span></td>
      <td><span class="status ${booking.paymentStatus}">${booking.paymentStatus}</span></td>
      <td>
        ${adminActions ? `
          <button class="btn btn-secondary" data-confirm="${booking.id}">Confirm</button>
          <button class="btn btn-danger" data-cancel="${booking.id}">Cancel</button>
        ` : "-"}
      </td>
    </tr>
  `;
}

function renderAdmin() {
  if (!state.currentUser || state.currentUser.role !== "admin") {
    renderLogin("Login as admin to open the admin dashboard.");
    return;
  }
  app.innerHTML = `
    <section class="section">
      ${sectionHeader("Admin Dashboard", "Operational control center", "Admin manages facilities, schedules, bookings, payments, events, and reports.")}
      <div class="dashboard-layout">
        <aside class="sidebar">
          <a href="#admin">Dashboard</a>
          <a href="#facilities">Facilities</a>
          <a href="#events">Events</a>
          <a href="#booking">Create Booking</a>
        </aside>
        <div>
          <div class="summary-grid">
            <div class="summary-card"><span>Users</span><strong>${state.summary.users}</strong></div>
            <div class="summary-card"><span>Facilities</span><strong>${state.summary.facilities}</strong></div>
            <div class="summary-card"><span>Bookings</span><strong>${state.summary.bookings}</strong></div>
            <div class="summary-card"><span>Revenue</span><strong>${formatRupiah(state.summary.revenue)}</strong></div>
          </div>
          <div class="panel">
            <div class="section-header">
              <div><h3>Booking management</h3><p>Confirm or cancel user bookings from this table.</p></div>
            </div>
            <div class="table-wrap">
              <table>${bookingTableHead()}<tbody>${state.bookings.map(booking => bookingRow(booking, true)).join("")}</tbody></table>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
  document.querySelectorAll("[data-confirm]").forEach(button => {
    button.addEventListener("click", () => updateBooking(button.dataset.confirm, "confirmed", "paid"));
  });
  document.querySelectorAll("[data-cancel]").forEach(button => {
    button.addEventListener("click", () => updateBooking(button.dataset.cancel, "cancelled", "unpaid"));
  });
}

async function updateBooking(id, bookingStatus, paymentStatus) {
  await api(`/api/bookings/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ bookingStatus, paymentStatus })
  });
  showToast("Booking updated.");
  await loadData();
  renderAdmin();
}

function renderLogin(message = "") {
  app.innerHTML = `
    <section class="section">
      ${sectionHeader("Authentication", "Login to continue", "Demo member: member@arenangor.test / password. Demo admin: admin@arenangor.test / password.")}
      <div class="split">
        <form class="panel" id="loginForm">
          ${message ? `<p><strong>${message}</strong></p>` : ""}
          <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" value="member@arenangor.test" required />
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" name="password" type="password" value="password" required />
          </div>
          <div class="actions">
            <button class="btn btn-primary" type="submit">Login</button>
            <button class="btn btn-secondary" type="button" id="adminDemo">Use Admin Demo</button>
          </div>
        </form>
        <form class="panel" id="registerForm">
          <h3>Register new member</h3>
          <div class="form-grid">
            <div class="field">
              <label for="registerName">Name</label>
              <input id="registerName" name="name" required />
            </div>
            <div class="field">
              <label for="registerPhone">Phone</label>
              <input id="registerPhone" name="phone" />
            </div>
            <div class="field full">
              <label for="registerEmail">Email</label>
              <input id="registerEmail" name="email" type="email" required />
            </div>
            <div class="field full">
              <label for="registerPassword">Password</label>
              <input id="registerPassword" name="password" type="password" required />
            </div>
          </div>
          <div class="actions">
            <button class="btn btn-primary" type="submit">Create Account</button>
          </div>
        </form>
      </div>
    </section>
  `;
  document.querySelector("#loginForm").addEventListener("submit", login);
  document.querySelector("#registerForm").addEventListener("submit", register);
  document.querySelector("#adminDemo").addEventListener("click", () => {
    document.querySelector("#email").value = "admin@arenangor.test";
    document.querySelector("#password").value = "password";
  });
}

async function login(event) {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const payload = await api("/api/login", {
      method: "POST",
      body: JSON.stringify({ email: form.email.value, password: form.password.value })
    });
    setUser(payload.user);
    showToast(`Logged in as ${payload.user.name}`);
    location.hash = payload.user.role === "admin" ? "#admin" : "#dashboard";
  } catch (error) {
    showToast(error.message);
  }
}

async function register(event) {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const payload = await api("/api/register", {
      method: "POST",
      body: JSON.stringify({
        name: form.name.value,
        phone: form.phone.value,
        email: form.email.value,
        password: form.password.value
      })
    });
    setUser(payload.user);
    showToast("Account created.");
    location.hash = "#dashboard";
  } catch (error) {
    showToast(error.message);
  }
}

function logout() {
  setUser(null);
  showToast("Logged out.");
  location.hash = "#home";
}

async function render() {
  setUser(state.currentUser);
  const route = (location.hash || "#home").split("?")[0];
  document.querySelectorAll(".main-nav a").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === route);
  });
  mainNav.classList.remove("open");

  if (!state.facilities.length) {
    await loadData();
  }

  const routes = {
    "#home": renderHome,
    "#facilities": renderFacilities,
    "#booking": renderBooking,
    "#events": renderEvents,
    "#dashboard": renderDashboard,
    "#admin": renderAdmin,
    "#login": renderLogin,
    "#register": renderLogin,
    "#logout": logout
  };
  (routes[route] || renderHome)();
}

navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
window.addEventListener("hashchange", render);
render().catch(error => {
  app.innerHTML = `<section class="section"><div class="empty-state">${error.message}</div></section>`;
});
