function updateTime() {
  let now = new Date();

  let hours = String(now.getHours()).padStart(2, '0');
  let minutes = String(now.getMinutes()).padStart(2, '0');

  document.getElementById("time").innerText = `${hours}:${minutes}`;
}

setInterval(updateTime, 1000);
updateTime();
