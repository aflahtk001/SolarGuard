export function hrConvertion(data) {
  let finalTime = "";
  let time = data.slice(11, 19);
  if (time.slice(0, 2) > 12) {
    let hr = time.slice(0, 2) - 12;
    let mnt = time.slice(3, 5);
    let sec = time.slice(6, 8);
    finalTime = hr + ":" + mnt + ":" + sec + " PM";
  } else {
    finalTime = data.slice(11, 19) + " AM";
  }
  return finalTime;
}

export function mntConversion(data) {
  let mnt = (data / 60).toFixed(2) + " hr";
  return mnt;
}

export function uvColor(data) {
  let color = "";
  if (data >= 0 && data < 3) color = "low";
  else if (data >= 3 && data < 6) color = "moderate";
  else if (data >= 6 && data < 8) color = "high";
  else color = "very-high";
  return color;
}

export function calculateUvPosition(uvValue) {
  let maxUv = 12;
  let cappedUv = Math.min(uvValue, maxUv);
  return (cappedUv / maxUv) * 100;
}

export function getOzoneStatus(ozoneValue) {
  if (ozoneValue < 220) return "Low (Ozone Hole)";
  if (ozoneValue < 300) return "Below Normal";
  if (ozoneValue <= 500) return "Normal";
  return "Above Normal";
}
