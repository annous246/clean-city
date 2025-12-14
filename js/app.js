// CleanCity Platform - Interactive JavaScript
// This provides all the fake functionality for demo purposes

// Global variables for demo data
let isLoggedIn = false;
let currentUser = "أحمد بن علي";
let currentUserType = "user"; // 'user' or 'admin'
let currentEventId = null;
let adminMapMode = "view"; // 'view', 'add', 'edit', 'delete'

// Demo data - Tunisia locations with real coordinates
const demoEvents = {
  1: {
    id: 1,
    title: "تنظيف حديقة الحبيب بورقيبة",
    location: "حديقة الحبيب بورقيبة، تونس العاصمة",
    coordinates: { lat: 36.8065, lng: 10.1815 },
    date: "غداً، 9:00 صباحاً",
    participants: 8,
    maxParticipants: 15,
    description: "ساعد في تنظيف الحديقة المركزية بعد فعاليات نهاية الأسبوع.",
    status: "active",
  },
  2: {
    id: 2,
    title: "حملة تنظيف شاطئ سيدي بوسعيد",
    location: "شاطئ سيدي بوسعيد، سوسة",
    coordinates: { lat: 36.8687, lng: 10.347 },
    date: "16 ديسمبر، 7:00 صباحاً",
    participants: 12,
    maxParticipants: 20,
    description: "انضم إلينا في جلسة تنظيف الشاطئ الصباحية المبكرة.",
    status: "active",
  },
  3: {
    id: 3,
    title: "جمع القمامة من وادي مجردة",
    location: "ضفاف وادي مجردة، القيروان",
    coordinates: { lat: 35.6781, lng: 10.0963 },
    date: "17 ديسمبر، 2:00 بعد الظهر",
    participants: 5,
    maxParticipants: 12,
    description: "نظف منطقة المشي الجميلة على ضفاف الوادي.",
    status: "active",
  },
  4: {
    id: 4,
    title: "تنظيف شارع الحبيب بورقيبة",
    location: "شارع الحبيب بورقيبة، تونس العاصمة",
    coordinates: { lat: 36.7998, lng: 10.1817 },
    date: "18 ديسمبر، 10:00 صباحاً",
    participants: 6,
    maxParticipants: 10,
    description: "تنظيف الشارع الرئيسي في العاصمة.",
    status: "active",
  },
  5: {
    id: 5,
    title: "تنظيف ميناء بنزرت",
    location: "الميناء القديم، بنزرت",
    coordinates: { lat: 37.2744, lng: 9.8739 },
    date: "19 ديسمبر، 8:00 صباحاً",
    participants: 4,
    maxParticipants: 8,
    description: "تنظيف منطقة الميناء القديم.",
    status: "active",
  },
};

// Google Maps variables
let map;
let adminMap;
let markers = [];
let adminMarkers = [];

// Authentication Functions
function showLogin() {
  document.getElementById("loginForm").classList.remove("d-none");
  document.getElementById("registerForm").classList.add("d-none");
}

function showRegister() {
  document.getElementById("loginForm").classList.add("d-none");
  document.getElementById("registerForm").classList.remove("d-none");
}

function login() {
  // Fake login animation
  const button = event.target;
  button.innerHTML = '<div class="loading"></div> Logging in...';
  button.disabled = true;

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1500);
}

function loginAdmin() {
  // Fake admin login animation
  const button = event.target;
  button.innerHTML = '<div class="loading"></div> Logging in as Admin...';
  button.disabled = true;

  setTimeout(() => {
    window.location.href = "admin-dashboard.html";
  }, 1500);
}

function register() {
  // Fake registration animation
  const button = event.target;
  button.innerHTML = '<div class="loading"></div> Creating Account...';
  button.disabled = true;

  setTimeout(() => {
    alert("Account created successfully! You can now log in.");
    showLogin();
    button.innerHTML = "Register";
    button.disabled = false;
  }, 2000);
}

// Event Management Functions
function showEventDetail(eventId) {
  const event = demoEvents[eventId];
  if (!event) return;

  const modal = document.getElementById("eventModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const participateBtn = document.getElementById("participateBtn");

  modalTitle.textContent = event.title;
  modalBody.innerHTML = `
        <div class="mb-2">
            <p><strong>📍 Location:</strong> ${event.location}</p>
            <p><strong>📅 Date & Time:</strong> ${event.date}</p>
            <p><strong>👥 Participants:</strong> ${event.participants}/${event.maxParticipants}</p>
            <p><strong>📝 Description:</strong> ${event.description}</p>
            <p><strong>🎯 What to bring:</strong> Comfortable clothes, water bottle, enthusiasm!</p>
            <p><strong>⏱️ Duration:</strong> Approximately 4 hours</p>
        </div>
        <div class="alert alert-info">
            <strong>🌟 Community Impact:</strong> Help make our city cleaner and more beautiful for everyone!
        </div>
    `;

  // Update participate button based on participation status
  if (event.participants < event.maxParticipants) {
    participateBtn.textContent = "Join Event";
    participateBtn.className = "btn btn-primary";
    participateBtn.onclick = () => participateEvent(eventId);
  } else {
    participateBtn.textContent = "Event Full";
    participateBtn.className = "btn btn-secondary";
    participateBtn.disabled = true;
  }

  modal.classList.add("show");
  currentEventId = eventId;
}

function participateEvent(eventId) {
  const event = demoEvents[eventId];
  if (!event) return;

  // Simulate joining animation
  const button = document.getElementById("participateBtn");
  button.innerHTML = '<div class="loading"></div> Joining...';
  button.disabled = true;

  setTimeout(() => {
    event.participants++;
    button.innerHTML = "✅ Joined!";
    button.className = "btn btn-success";

    // Show success alert
    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = `
            <div class="alert alert-success">
                <strong>🎉 Successfully joined!</strong> You're now registered for this cleaning event.
                You can access the chat room and coordinate with other participants.
            </div>
            <p><strong>📍 Location:</strong> ${event.location}</p>
            <p><strong>📅 Date & Time:</strong> ${event.date}</p>
            <p><strong>👥 Participants:</strong> ${event.participants}/${event.maxParticipants}</p>
        `;

    setTimeout(() => {
      closeModal();
    }, 2000);
  }, 1500);
}

function openChat() {
  closeModal();
  window.location.href = "chat.html";
}

// User Requests Functions
function submitRequest() {
  const button = event.target;
  button.innerHTML = '<div class="loading"></div> Submitting...';
  button.disabled = true;

  setTimeout(() => {
    document.getElementById("successModal").classList.add("show");
    document.getElementById("requestForm").reset();
    document.getElementById("photoPreview").innerHTML = "";
    button.innerHTML = "Submit Cleaning Request";
    button.disabled = false;
  }, 2000);
}

// Handle photo upload preview
document.addEventListener("DOMContentLoaded", function () {
  const photoUpload = document.getElementById("photoUpload");
  if (photoUpload) {
    photoUpload.addEventListener("change", function (e) {
      const preview = document.getElementById("photoPreview");
      preview.innerHTML = "";

      for (let i = 0; i < e.target.files.length && i < 3; i++) {
        const file = e.target.files[i];
        const div = document.createElement("div");
        div.style.cssText =
          "display: inline-block; background: #E9ECEF; padding: 10px; border-radius: 8px; margin-right: 10px; border: 2px solid #2ECC40;";
        div.innerHTML = `📸 ${file.name.substring(0, 15)}...`;
        preview.appendChild(div);
      }
    });
  }
});

// Admin Functions
function approveRequest(requestId, title, location) {
  const modal = document.getElementById("approvalModal");
  document.getElementById("approvalEventTitle").value = title || "";
  document.getElementById("approvalEventLocation").value = location || "";

  // Set default date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById("approvalEventDate").value = tomorrow
    .toISOString()
    .slice(0, 16);

  modal.classList.add("show");
  currentRequestId = requestId;
}

function rejectRequest(requestId) {
  const modal = document.getElementById("rejectionModal");
  modal.classList.add("show");
  currentRequestId = requestId;
}

function confirmApproval() {
  const button = event.target;
  button.innerHTML = '<div class="loading"></div> Creating Event...';
  button.disabled = true;

  setTimeout(() => {
    alert(
      "✅ Request approved! Cleaning event has been created and the user has been notified."
    );
    closeModal();
    location.reload(); // Simulate page refresh with updated data
  }, 2000);
}

function confirmRejection() {
  const reason = document.getElementById("rejectionReason").value;
  if (!reason.trim()) {
    alert("Please provide a reason for rejection.");
    return;
  }

  const button = event.target;
  button.innerHTML = '<div class="loading"></div> Processing...';
  button.disabled = true;

  setTimeout(() => {
    alert(
      "❌ Request rejected. The user has been notified with your feedback."
    );
    closeModal();
    location.reload(); // Simulate page refresh with updated data
  }, 1500);
}

// Admin Map Functions
function enableAddMode() {
  adminMapMode = "add";
  updateMapMode();
  document.getElementById("adminMapMode").innerHTML =
    "<strong>Add Mode:</strong> Click anywhere on the map to add new cleaning event";
  document.getElementById("adminMapMode").className = "alert alert-success";
}

function enableEditMode() {
  adminMapMode = "edit";
  updateMapMode();
  document.getElementById("adminMapMode").innerHTML =
    "<strong>Edit Mode:</strong> Click on existing pins to edit events";
  document.getElementById("adminMapMode").className = "alert alert-warning";
}

function enableDeleteMode() {
  adminMapMode = "delete";
  updateMapMode();
  document.getElementById("adminMapMode").innerHTML =
    "<strong>Delete Mode:</strong> Click on pins to delete events";
  document.getElementById("adminMapMode").className = "alert alert-danger";
}

function resetMode() {
  adminMapMode = "view";
  updateMapMode();
  document.getElementById("adminMapMode").innerHTML =
    "<strong>View Mode:</strong> Click on existing pins to view event details";
  document.getElementById("adminMapMode").className = "alert alert-info";
}

function updateMapMode() {
  const map = document.getElementById("adminMap");
  if (adminMapMode === "add") {
    map.style.cursor = "crosshair";
    map.onclick = addEventAtClick;
  } else {
    map.style.cursor = "pointer";
    map.onclick = null;
  }
}

function addEventAtClick(event) {
  if (adminMapMode !== "add") return;

  const rect = event.target.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;

  // Add new pin
  const newPin = document.createElement("div");
  newPin.className = "map-pin";
  newPin.style.top = y + "%";
  newPin.style.left = x + "%";
  newPin.onclick = () => handlePinClick(Date.now());

  document.getElementById("adminMap").appendChild(newPin);

  // Auto-fill form
  document.getElementById("eventTitle").value = "New Cleanup Event";
  document.getElementById("eventLocation").value = `Location at ${Math.round(
    x
  )}%, ${Math.round(y)}%`;

  alert(
    "📍 Pin added! Please fill out the event details form to create the event."
  );
}

function handlePinClick(eventId) {
  switch (adminMapMode) {
    case "view":
      showEventDetail(eventId);
      break;
    case "edit":
      editEvent(eventId);
      break;
    case "delete":
      if (confirm("Are you sure you want to delete this event?")) {
        deleteEvent(eventId);
      }
      break;
  }
}

function createEvent() {
  const title = document.getElementById("eventTitle").value;
  if (!title.trim()) {
    alert("Please fill in the event title.");
    return;
  }

  const button = event.target;
  button.innerHTML = '<div class="loading"></div> Creating Event...';
  button.disabled = true;

  setTimeout(() => {
    alert("🎉 Event created successfully!");
    document.getElementById("newEventForm").reset();
    button.innerHTML = "Create Event";
    button.disabled = false;
    location.reload(); // Simulate refresh with new data
  }, 2000);
}

function editEvent(eventId) {
  const event = demoEvents[eventId];
  if (event) {
    document.getElementById("editEventTitle").value = event.title;
    document.getElementById("editEventLocation").value = event.location;
    document.getElementById("editEventMaxParticipants").value =
      event.maxParticipants;
    document.getElementById("editEventDescription").value = event.description;

    document.getElementById("editEventModal").classList.add("show");
    currentEventId = eventId;
  }
}

function deleteEvent(eventId) {
  const pin = document.querySelector(`[data-event="${eventId}"]`);
  const eventCard = document.querySelector(`[data-event="${eventId}"]`);

  if (pin) pin.remove();
  if (eventCard) eventCard.remove();

  alert("🗑️ Event deleted successfully!");
}

function saveEventChanges() {
  const button = event.target;
  button.innerHTML = '<div class="loading"></div> Saving...';
  button.disabled = true;

  setTimeout(() => {
    alert("✅ Event updated successfully!");
    closeModal();
    button.innerHTML = "Save Changes";
    button.disabled = false;
    location.reload();
  }, 1500);
}

// Request Management Functions
function showRequests(type) {
  // Hide all request sections
  document.getElementById("pendingRequests").classList.add("d-none");
  document.getElementById("approvedRequests").classList.add("d-none");
  document.getElementById("rejectedRequests").classList.add("d-none");

  // Reset all tabs
  document.querySelectorAll('[id$="Tab"]').forEach((tab) => {
    tab.className = "btn btn-secondary";
  });

  // Show selected section and highlight tab
  switch (type) {
    case "pending":
      document.getElementById("pendingRequests").classList.remove("d-none");
      document.getElementById("pendingTab").className = "btn btn-warning";
      break;
    case "approved":
      document.getElementById("approvedRequests").classList.remove("d-none");
      document.getElementById("approvedTab").className = "btn btn-primary";
      break;
    case "rejected":
      document.getElementById("rejectedRequests").classList.remove("d-none");
      document.getElementById("rejectedTab").className = "btn btn-danger";
      break;
    case "all":
      // Show all sections
      document.getElementById("pendingRequests").classList.remove("d-none");
      document.getElementById("approvedRequests").classList.remove("d-none");
      document.getElementById("rejectedRequests").classList.remove("d-none");
      document.getElementById("allTab").className = "btn btn-info";
      break;
  }
}

// Chat Functions
function sendMessage() {
  const input = document.getElementById("messageInput");
  const message = input.value.trim();

  if (!message) return;

  const chatMessages = document.getElementById("chatMessages");
  const messageDiv = document.createElement("div");
  messageDiv.className = "message sent";
  messageDiv.innerHTML = `
        <strong>You:</strong> ${message}
        <small style="display: block; color: rgba(255,255,255,0.7); margin-top: 5px;">Just now</small>
    `;

  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  input.value = "";

  // Simulate response after a delay
  setTimeout(() => {
    const responses = [
      "Thanks for sharing!",
      "Great point!",
      "I agree with that.",
      "Looking forward to it!",
      "That's very helpful, thanks!",
    ];

    const responseDiv = document.createElement("div");
    responseDiv.className = "message received";
    responseDiv.innerHTML = `
            <strong>Emma Wilson:</strong> ${
              responses[Math.floor(Math.random() * responses.length)]
            }
            <small style="display: block; color: #888; margin-top: 5px;">Just now</small>
        `;

    chatMessages.appendChild(responseDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 2000 + Math.random() * 3000);
}

function handleEnterKey(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
}

function leaveEvent() {
  document.getElementById("leaveEventModal").classList.add("show");
}

function confirmLeave() {
  alert("You have left the event. Redirecting to dashboard...");
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1000);
}

function shareLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(4);
        const lng = position.coords.longitude.toFixed(4);
        alert(`📍 تم مشاركة موقعك: ${lat}, ${lng} مع المشاركين`);
      },
      () => {
        alert("📍 تم مشاركة الموقع: حديقة الحبيب بورقيبة، المدخل الرئيسي");
      }
    );
  } else {
    alert("📍 تم مشاركة الموقع: حديقة الحبيب بورقيبة، المدخل الرئيسي");
  }
}

function requestHelp() {
  alert("🚨 تم إرسال طلب المساعدة إلى منظم الحدث والمشاركين القريبين!");
}

function viewEventMap() {
  // Open Google Maps with event location
  const eventLocation = demoEvents[1];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${eventLocation.coordinates.lat},${eventLocation.coordinates.lng}`;
  window.open(mapsUrl, "_blank");
}

// Modal Functions
function closeModal() {
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.classList.remove("show");
  });
}

// View functions
function viewEventDetails(eventId) {
  alert(`Viewing event details for event ${eventId}`);
}

function viewRequestDetails(requestId) {
  alert(`Viewing detailed photos and information for request ${requestId}`);
}

// Initialize page-specific functions
document.addEventListener("DOMContentLoaded", function () {
  // Auto-scroll chat to bottom
  const chatMessages = document.getElementById("chatMessages");
  if (chatMessages) {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Initialize admin map mode if on admin map page
  if (document.getElementById("adminMap")) {
    resetMode();
  }

  // Close modals when clicking outside
  window.onclick = function (event) {
    if (event.target.classList.contains("modal")) {
      closeModal();
    }
  };

  // Add some demo notifications for admin dashboard
  if (window.location.pathname.includes("admin-dashboard")) {
    setTimeout(() => {
      // Simulate real-time updates
      const activities = document.querySelectorAll("#recentActivity > div");
      if (activities.length > 0) {
        activities[0].style.background = "#E8F5E8";
        activities[0].style.border = "2px solid #2ECC40";
      }
    }, 3000);
  }

  // Add hover effects for map pins
  document.querySelectorAll(".map-pin").forEach((pin) => {
    pin.addEventListener("mouseenter", function () {
      this.style.transform = this.style.transform.includes("scale")
        ? this.style.transform
        : (this.style.transform || "rotate(-45deg)") + " scale(1.2)";
    });

    pin.addEventListener("mouseleave", function () {
      this.style.transform = this.style.transform.replace(" scale(1.2)", "");
    });
  });
});

// Simulate some dynamic updates
setInterval(() => {
  // Update participant count occasionally
  const participantCounts = document.querySelectorAll(".stat-number");
  participantCounts.forEach((count) => {
    if (Math.random() < 0.1) {
      // 10% chance every interval
      const currentValue = parseInt(count.textContent);
      const change = Math.random() < 0.7 ? 1 : -1; // 70% chance to increase
      count.textContent = Math.max(0, currentValue + change);
    }
  });
}, 10000); // Every 10 seconds
// Google Maps initialization functions
function initMap() {
  // Center map on Tunisia
  const tunisiaCenter = { lat: 36.8065, lng: 10.1815 };

  map = new google.maps.Map(document.getElementById("map"), {
    zoom: 8,
    center: tunisiaCenter,
    styles: [
      {
        featureType: "poi",
        elementType: "labels.text.fill",
        stylers: [{ color: "#746855" }],
      },
      {
        featureType: "poi.park",
        elementType: "geometry",
        stylers: [{ color: "#a5b076" }],
      },
      {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#4682b4" }],
      },
    ],
  });

  // Add markers for each event
  Object.values(demoEvents).forEach((event) => {
    const marker = new google.maps.Marker({
      position: event.coordinates,
      map: map,
      title: event.title,
      icon: {
        url:
          "data:image/svg+xml;base64," +
          btoa(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" viewBox="0 0 30 40">
                        <path fill="#E74C3C" stroke="#fff" stroke-width="2" d="M15 0C6.7 0 0 6.7 0 15c0 8.3 15 25 15 25s15-16.7 15-25C30 6.7 23.3 0 15 0z"/>
                        <circle fill="#fff" cx="15" cy="15" r="6"/>
                    </svg>
                `),
        scaledSize: new google.maps.Size(30, 40),
        anchor: new google.maps.Point(15, 40),
      },
    });

    // Add click event to marker
    marker.addListener("click", () => {
      showEventDetail(event.id);
    });

    markers.push(marker);
  });
}

function initAdminMap() {
  // Center map on Tunisia
  const tunisiaCenter = { lat: 36.8065, lng: 10.1815 };

  adminMap = new google.maps.Map(document.getElementById("adminMap"), {
    zoom: 8,
    center: tunisiaCenter,
    styles: [
      {
        featureType: "poi",
        elementType: "labels.text.fill",
        stylers: [{ color: "#746855" }],
      },
      {
        featureType: "poi.park",
        elementType: "geometry",
        stylers: [{ color: "#a5b076" }],
      },
      {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#4682b4" }],
      },
    ],
  });

  // Add existing event markers
  Object.values(demoEvents).forEach((event) => {
    const marker = new google.maps.Marker({
      position: event.coordinates,
      map: adminMap,
      title: event.title,
      icon: {
        url:
          "data:image/svg+xml;base64," +
          btoa(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" viewBox="0 0 30 40">
                        <path fill="#E74C3C" stroke="#fff" stroke-width="2" d="M15 0C6.7 0 0 6.7 0 15c0 8.3 15 25 15 25s15-16.7 15-25C30 6.7 23.3 0 15 0z"/>
                        <circle fill="#fff" cx="15" cy="15" r="6"/>
                    </svg>
                `),
        scaledSize: new google.maps.Size(30, 40),
        anchor: new google.maps.Point(15, 40),
      },
    });

    // Add click event based on admin mode
    marker.addListener("click", () => {
      handlePinClick(event.id);
    });

    adminMarkers.push(marker);
  });

  // Add click listener for adding new events
  adminMap.addListener("click", (event) => {
    if (adminMapMode === "add") {
      addEventAtLocation(event.latLng);
    }
  });
}

function addEventAtLocation(latLng) {
  // Add new marker at clicked location
  const marker = new google.maps.Marker({
    position: latLng,
    map: adminMap,
    title: "حدث جديد",
    icon: {
      url:
        "data:image/svg+xml;base64," +
        btoa(`
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" viewBox="0 0 30 40">
                    <path fill="#F39C12" stroke="#fff" stroke-width="2" d="M15 0C6.7 0 0 6.7 0 15c0 8.3 15 25 15 25s15-16.7 15-25C30 6.7 23.3 0 15 0z"/>
                    <circle fill="#fff" cx="15" cy="15" r="6"/>
                </svg>
            `),
      scaledSize: new google.maps.Size(30, 40),
      anchor: new google.maps.Point(15, 40),
    },
  });

  // Auto-fill form with location info
  document.getElementById("eventTitle").value = "حدث تنظيف جديد";
  document.getElementById("eventLocation").value = `موقع جديد: ${latLng
    .lat()
    .toFixed(4)}, ${latLng.lng().toFixed(4)}`;

  alert("📍 تمت إضافة نقطة جديدة! يرجى ملء تفاصيل الحدث.");
}
console.log("🧹 CleanCity Platform loaded successfully! Ready for demo.");
