export const modifiedPara = (data, cn, ap = '', bname) => {
  if (!data) {
    return null
  }
  let br = bname
  let modifiedHtmlCode = data?.replace(/\{\{location\}\}/ig, customizeAirport(ap))
  modifiedHtmlCode = cn ? modifiedHtmlCode.replace(/\{\{country\}\}/ig, customizeAirport(cn)) : modifiedHtmlCode;
  modifiedHtmlCode = br ? modifiedHtmlCode.replace(/\{\{brand\}\}/ig, customizeAirport(br)) : modifiedHtmlCode
  modifiedHtmlCode = br ? modifiedHtmlCode.replace(/\{\{company\}\}/ig, customizeAirport(br)) : modifiedHtmlCode
  modifiedHtmlCode = br ? modifiedHtmlCode.replace(/\{\{group\}\}/ig, customizeAirport(br)) : modifiedHtmlCode

  return modifiedHtmlCode
}

export function formatWithCommas(number) {
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}


export function customizeAirport(data) {
  let val = data?.split("-")
  val = val?.map(el => {
    return el[0].toUpperCase() + el.slice(1, el.length).toLowerCase()
  });
  val = val?.join(" ")
  return val
}

export function getRadiusFromZoom(zoomLevel) {
  return 40075 / Math.pow(2, zoomLevel);
}

export function formatDate(isoDate) {
  const date = new Date(isoDate);
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  return date.toLocaleDateString('en-US', options);
}


export function downloadDocumentFast(url, filename) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;    // this tells the browser “save as”
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function getDaysSince(date) {
  if (!date) return null; // handle invalid case

  const createdDate = new Date(date); // ensure it's a Date object
  const now = new Date();

  // Calculate the time difference in milliseconds
  const diffMs = now - createdDate;

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(seconds / 3600);
  const days = Math.floor(seconds / 86400);

  if (days >= 1) return days === 1 ? "1 day" : `${days} days`;
  if (hours >= 1) return hours === 1 ? "1 hour" : `${hours} hours`;
  if (minutes >= 1) return minutes === 1 ? "1 minute" : `${minutes} minutes`;
  return seconds === 1 ? "1 second" : `${seconds} seconds`;
}


export function parseDimensionPart(part) {
  const match = part.match(/^(\d+)'(?:\s*(\d+))?(?:")?$/);
  if (!match) throw new Error(`Invalid dimension format: "${part}"`);
  const feet = parseInt(match[1], 10);
  const inches = match[2] ? parseInt(match[2], 10) : 0;
  return feet + inches / 12;
}


export function getPlaceIdByAutocomplete(
  address
) {
  return new Promise((resolve, reject) => {
    const service = new window.google.maps.places.AutocompleteService();

    service.getPlacePredictions(
      { input: address, types: ["geocode"] },
      (predictions, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          predictions &&
          predictions.length > 0
        ) {
          resolve(predictions[0].place_id);
        } else if (status === window.google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
          resolve(null);
        } else {
          reject(new Error("AutocompleteService failed: " + status));
        }
      }
    );
  });
}