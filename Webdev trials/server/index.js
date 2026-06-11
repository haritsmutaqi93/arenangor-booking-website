const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 3000);
const ROOT = path.join(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_FILE = path.join(ROOT, "data", "arenangor-data.json");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml"
};

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", chunk => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error("Request body is too large"));
      }
    });
    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(error);
      }
    });
  });
}

function hashPassword(password) {
  return crypto.createHash("sha256").update(String(password)).digest("hex");
}

function publicUser(user) {
  if (!user) return null;
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

function rupiah(value) {
  return Number(value || 0);
}

function hoursBetween(startTime, endTime) {
  const [startHour, startMinute] = startTime.split(":").map(Number);
  const [endHour, endMinute] = endTime.split(":").map(Number);
  return Math.max(1, (endHour * 60 + endMinute - startHour * 60 - startMinute) / 60);
}

function isSlotTaken(data, facilityId, bookingDate, startTime, endTime) {
  return data.bookings.some(booking => {
    if (booking.facilityId !== facilityId || booking.bookingDate !== bookingDate) return false;
    if (["cancelled"].includes(booking.bookingStatus)) return false;
    return startTime < booking.endTime && endTime > booking.startTime;
  });
}

async function handleApi(req, res, url) {
  const data = readData();
  const route = url.pathname;

  if (req.method === "GET" && route === "/api/health") {
    return sendJson(res, 200, { ok: true, project: "Arenangor" });
  }

  if (req.method === "GET" && route === "/api/facilities") {
    return sendJson(res, 200, data.facilities);
  }

  if (req.method === "GET" && route.startsWith("/api/facilities/")) {
    const id = decodeURIComponent(route.split("/").pop());
    const facility = data.facilities.find(item => item.id === id);
    if (!facility) return sendJson(res, 404, { message: "Facility not found" });
    return sendJson(res, 200, facility);
  }

  if (req.method === "GET" && route === "/api/events") {
    return sendJson(res, 200, data.events.filter(event => event.status === "published"));
  }

  if (req.method === "GET" && route === "/api/bookings") {
    const enriched = data.bookings.map(booking => ({
      ...booking,
      user: publicUser(data.users.find(user => user.id === booking.userId)),
      facility: data.facilities.find(facility => facility.id === booking.facilityId)
    }));
    return sendJson(res, 200, enriched);
  }

  if (req.method === "POST" && route === "/api/register") {
    const body = await parseBody(req);
    if (!body.name || !body.email || !body.password) {
      return sendJson(res, 400, { message: "Name, email, and password are required" });
    }
    const exists = data.users.some(user => user.email.toLowerCase() === body.email.toLowerCase());
    if (exists) return sendJson(res, 409, { message: "Email already registered" });

    const user = {
      id: `usr_${Date.now()}`,
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone || "",
      passwordHash: hashPassword(body.password),
      role: "user",
      createdAt: new Date().toISOString()
    };
    data.users.push(user);
    writeData(data);
    return sendJson(res, 201, { user: publicUser(user) });
  }

  if (req.method === "POST" && route === "/api/login") {
    const body = await parseBody(req);
    const user = data.users.find(item => item.email.toLowerCase() === String(body.email || "").toLowerCase());
    const validDemoPassword = user && user.passwordHash.startsWith("demo-") && body.password === "password";
    const validHashedPassword = user && user.passwordHash === hashPassword(body.password || "");
    if (!user || (!validDemoPassword && !validHashedPassword)) {
      return sendJson(res, 401, { message: "Invalid email or password" });
    }
    return sendJson(res, 200, { user: publicUser(user) });
  }

  if (req.method === "POST" && route === "/api/bookings") {
    const body = await parseBody(req);
    const required = ["userId", "facilityId", "bookingDate", "startTime", "endTime"];
    const missing = required.filter(field => !body[field]);
    if (missing.length) return sendJson(res, 400, { message: `Missing fields: ${missing.join(", ")}` });

    const facility = data.facilities.find(item => item.id === body.facilityId);
    const user = data.users.find(item => item.id === body.userId);
    if (!facility || !user) return sendJson(res, 404, { message: "User or facility not found" });
    if (body.endTime <= body.startTime) {
      return sendJson(res, 400, { message: "End time must be after start time" });
    }
    if (isSlotTaken(data, body.facilityId, body.bookingDate, body.startTime, body.endTime)) {
      return sendJson(res, 409, { message: "Selected time slot is already booked" });
    }

    const booking = {
      id: `bkg_${Date.now()}`,
      userId: body.userId,
      facilityId: body.facilityId,
      bookingDate: body.bookingDate,
      startTime: body.startTime,
      endTime: body.endTime,
      totalPrice: Math.round(hoursBetween(body.startTime, body.endTime) * rupiah(facility.pricePerHour)),
      bookingStatus: "pending",
      paymentStatus: "unpaid",
      notes: body.notes || "",
      createdAt: new Date().toISOString()
    };
    data.bookings.push(booking);
    writeData(data);
    return sendJson(res, 201, { booking });
  }

  if (req.method === "PATCH" && route.startsWith("/api/bookings/")) {
    const bookingId = decodeURIComponent(route.split("/").pop());
    const body = await parseBody(req);
    const booking = data.bookings.find(item => item.id === bookingId);
    if (!booking) return sendJson(res, 404, { message: "Booking not found" });

    if (body.bookingStatus) booking.bookingStatus = body.bookingStatus;
    if (body.paymentStatus) booking.paymentStatus = body.paymentStatus;
    writeData(data);
    return sendJson(res, 200, { booking });
  }

  if (req.method === "GET" && route === "/api/admin/summary") {
    const totalRevenue = data.bookings
      .filter(booking => booking.paymentStatus === "paid")
      .reduce((sum, booking) => sum + Number(booking.totalPrice), 0);
    return sendJson(res, 200, {
      users: data.users.length,
      facilities: data.facilities.length,
      bookings: data.bookings.length,
      pendingBookings: data.bookings.filter(booking => booking.bookingStatus === "pending").length,
      revenue: totalRevenue
    });
  }

  return sendJson(res, 404, { message: "API route not found" });
}

function serveStatic(req, res, url) {
  const requestedPath = url.pathname === "/" ? "/index.html" : url.pathname;
  const safePath = path.normalize(decodeURIComponent(requestedPath)).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      fs.readFile(path.join(PUBLIC_DIR, "index.html"), (indexError, indexContent) => {
        if (indexError) {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        res.writeHead(200, { "Content-Type": mimeTypes[".html"] });
        res.end(indexContent);
      });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    serveStatic(req, res, url);
  } catch (error) {
    sendJson(res, 500, { message: error.message || "Server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Arenangor website running at http://localhost:${PORT}`);
});
