# Real-Time Communication in Node.js

A beginner-friendly project demonstrating three popular real-time communication techniques:

* **Long Polling**
* **Server-Sent Events (SSE)**
* **WebSockets**

This project helps understand how clients and servers exchange live data in modern web applications.

---

## 📌 What You'll Learn

### 1️⃣ Long Polling

* Client sends a request to the server.
* Server waits until new data is available.
* Once data is sent, client reconnects.

**Use Cases:** Notifications, older chat systems.

### 2️⃣ Server-Sent Events (SSE)

* Server continuously pushes updates.
* Uses normal HTTP connection.
* One-way communication (**Server ➜ Client**).

**Use Cases:** Live scores, news feeds, stock prices.

### 3️⃣ WebSockets

* Full-duplex communication.
* Client and server can send messages anytime.
* Persistent low-latency connection.

**Use Cases:** Chat apps, multiplayer games, collaboration tools.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* ws (WebSocket library)
* HTML / JavaScript

---

## 📂 Project Structure

```bash
RealTimeCommunication/
│── longPolling.js
│── sse.js
│── websocket.js
│── package.json
│── README.md
```

---

## 🚀 Installation

```bash
git clone https://github.com/yourusername/realtime-communication.git
cd realtime-communication
npm install
```

---

## ▶️ Run the Servers

### Long Polling

```bash
node longPolling.js
```

### Server-Sent Events

```bash
node sse.js
```

### WebSocket

```bash
node websocket.js
```

---

## 📊 Comparison Table

| Feature         | Long Polling     | SSE             | WebSocket      |
| --------------- | ---------------- | --------------- | -------------- |
| Connection Type | Repeated HTTP    | Persistent HTTP | Persistent TCP |
| Direction       | Request/Response | Server ➜ Client | Two-way        |
| Speed           | Medium           | Fast            | Very Fast      |
| Complexity      | Easy             | Easy            | Medium         |
| Best Use        | Notifications    | Live Updates    | Chat / Gaming  |

---

## 🎯 Why This Project?

* Learn real-time backend concepts
* Understand modern communication protocols
* Useful for interviews and system design
* Great beginner Node.js project

---

## 📚 Future Improvements

* Chat app using WebSockets
* Authentication
* React frontend
* Typing indicators
* Room support

---

## 👨‍💻 Author

**Vaibhav Sharma**

---

## ⭐ Support

If you like this project, give it a **star** on GitHub 🚀
