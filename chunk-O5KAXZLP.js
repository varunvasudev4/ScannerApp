function e(n){return n.status==="pending"?"scan":n.status==="scanned"&&!n.signatureDataUrl&&!n.signatureSkipped?"signature":"summary"}export{e as a};
