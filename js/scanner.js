// Camera QR scanning (BarcodeDetector) and table linking.
let stream=null,tmr=null;
function stopScan(){clearInterval(tmr);if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
function setTable(n){stopScan();S.table=+n;S.v='menu';toast('Linked to Table '+n);render()}
async function startScan(){const v=$('cam'),m=$('cm');if(!v)return;
 if(!('BarcodeDetector' in window)||!navigator.mediaDevices){m.textContent='Live scanning isn’t supported in this browser. Choose your table below.';return}
 try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});v.srcObject=stream;await v.play();const d=new BarcodeDetector({formats:['qr_code']});m.textContent='Point the camera at the QR on your table.';
  tmr=setInterval(async()=>{try{const r=await d.detect(v),x=r[0]&&/(?:TABLE-)?(\d{1,2})\s*$/i.exec(r[0].rawValue);if(x&&+x[1]>=1&&+x[1]<=12)setTable(x[1])}catch(e){}},400)}
 catch(e){m.textContent='Camera isn’t available here. Choose your table below.'}}
