export const modifiedPara=(data, cn, ap='', bname) =>{
    if(!data){
        return null
    }
    let br = bname
    let modifiedHtmlCode =  data?.replace(/\{\{location\}\}/ig, customizeAirport(ap))
    modifiedHtmlCode = cn ? modifiedHtmlCode.replace(/\{\{country\}\}/ig, customizeAirport(cn)) : modifiedHtmlCode;
    modifiedHtmlCode = br ? modifiedHtmlCode.replace(/\{\{brand\}\}/ig, customizeAirport(br)) : modifiedHtmlCode
    modifiedHtmlCode = br ? modifiedHtmlCode.replace(/\{\{company\}\}/ig, customizeAirport(br)) : modifiedHtmlCode
    modifiedHtmlCode = br ? modifiedHtmlCode.replace(/\{\{group\}\}/ig, customizeAirport(br)) : modifiedHtmlCode
  
    return modifiedHtmlCode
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
