CREATE TABLE users (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(30),
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'user',
  created_at DATETIME NOT NULL
);

CREATE TABLE facilities (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  description TEXT,
  price_per_hour DECIMAL(12, 2) NOT NULL,
  capacity INT,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  image VARCHAR(120)
);

CREATE TABLE schedules (
  id VARCHAR(40) PRIMARY KEY,
  facility_id VARCHAR(40) NOT NULL,
  day_of_week VARCHAR(20) NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'available',
  FOREIGN KEY (facility_id) REFERENCES facilities(id)
);

CREATE TABLE bookings (
  id VARCHAR(40) PRIMARY KEY,
  user_id VARCHAR(40) NOT NULL,
  facility_id VARCHAR(40) NOT NULL,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  total_price DECIMAL(12, 2) NOT NULL,
  booking_status VARCHAR(20) NOT NULL DEFAULT 'pending',
  payment_status VARCHAR(20) NOT NULL DEFAULT 'unpaid',
  notes TEXT,
  created_at DATETIME NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (facility_id) REFERENCES facilities(id)
);

CREATE TABLE payments (
  id VARCHAR(40) PRIMARY KEY,
  booking_id VARCHAR(40) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  method VARCHAR(40),
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  paid_at DATETIME,
  FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

CREATE TABLE events (
  id VARCHAR(40) PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'published'
);
