function n(e,t){return e.status==="pending"?t.firstRoute():e.status==="scanned"&&!e.signatureDataUrl&&!e.signatureSkipped?t.nextRoute(t.firstRoute())??t.lastRoute():t.lastRoute()}export{n as a};
