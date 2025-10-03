// Only fetch location if lat/lon not already present
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(success, fail);
} else {
  alert("Geolocation not supported.");
}

function success(position) {
  const lat = position.coords.latitude.toFixed(6);
  const lon = position.coords.longitude.toFixed(6);

  const urlParams = new URLSearchParams(window.location.search);
  const currentLat = urlParams.get("lat");
  const currentLon = urlParams.get("lon");

  if (currentLat !== lat || currentLon !== lon) {
    window.location.href = `/?lat=${lat}&lon=${lon}`;
  } else {
    document.getElementById("content").style.display = "block";
  }
}

function fail() {
  alert("Unable to get location");
}
