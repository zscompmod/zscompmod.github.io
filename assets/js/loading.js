var TIP_SECONDS = 8;
var currentTip = -1;

function showRandomTip() {
  var next = Math.floor(Math.random() * TIPS.length);
  if (TIPS.length > 1 && next === currentTip) {
    next = (next + 1 + Math.floor(Math.random() * (TIPS.length - 1))) % TIPS.length;
  }
  currentTip = next;
  document.getElementById("tip").textContent = TIPS[next];
}

function backgroundExists(number, callback) {
  if (location.protocol === "file:") {
    var image = new Image();
    image.onload = function () { callback(true); };
    image.onerror = function () { callback(false); };
    image.src = BACKGROUNDS + number + BACKGROUND_TYPE;
    return;
  }
  var request = new XMLHttpRequest();
  request.open("HEAD", BACKGROUNDS + number + BACKGROUND_TYPE);
  request.onload = function () { callback(request.status === 200); };
  request.onerror = function () { callback(false); };
  request.send();
}

function countBackgrounds(found, missing, callback) {
  if (missing !== null && missing - found <= 1) {
    callback(found);
    return;
  }
  var number = missing === null ? Math.max(1, found * 2) : Math.floor((found + missing) / 2);
  backgroundExists(number, function (exists) {
    if (exists) {
      countBackgrounds(number, missing, callback);
    } else {
      countBackgrounds(found, number, callback);
    }
  });
}

if (TIPS.length > 0) {
  showRandomTip();
  setInterval(showRandomTip, TIP_SECONDS * 1000);
} else {
  document.querySelector(".tips").hidden = true;
}

countBackgrounds(0, null, function (count) {
  if (count > 0) {
    var number = 1 + Math.floor(Math.random() * count);
    document.body.style.backgroundImage = "url('" + BACKGROUNDS + number + BACKGROUND_TYPE + "')";
  }
});

function GameDetails(serverName, serverUrl, mapName) {
  var icon = document.getElementById("map-icon");
  document.getElementById("map-name").textContent = mapName;
  icon.onload = function () { icon.hidden = false; };
  icon.onerror = function () {
    icon.onerror = null;
    icon.src = MAP_ICONS + "nomapicon.png";
  };
  icon.src = MAP_ICONS + encodeURIComponent(mapName.toLowerCase()) + ".png";
}
