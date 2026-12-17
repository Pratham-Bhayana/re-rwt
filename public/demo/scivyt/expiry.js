/* Demo link expiry. Change EXPIRES to extend the preview. */
(function(){
  var EXPIRES = new Date("2026-12-18T18:00:00+05:30");
  if (Date.now() < EXPIRES.getTime()) return;
  document.documentElement.style.visibility = "hidden";
  document.addEventListener("DOMContentLoaded", function(){
    document.title = "Preview expired";
    document.body.innerHTML =
      '<div style="min-height:100vh;display:grid;place-items:center;background:#EEF1F6;font-family:Outfit,system-ui,sans-serif;padding:24px">' +
      '<div style="max-width:440px;text-align:center;background:#fff;border-radius:28px;padding:48px 32px;box-shadow:0 24px 60px -30px rgba(40,60,100,.35)">' +
      '<div style="font-size:13px;letter-spacing:.3em;font-weight:600;color:#0E1420">SCIVYT</div>' +
      '<h1 style="font-size:30px;font-weight:500;margin:20px 0 10px;color:#0E1420">This preview has expired</h1>' +
      '<p style="color:#6B7484;margin:0;line-height:1.6">Please contact Rise With Tech for an updated link.</p>' +
      '<a href="https://risewithtech.com" style="display:inline-block;margin-top:28px;background:#0E1420;color:#fff;border-radius:999px;padding:14px 26px;text-decoration:none;font-weight:500">risewithtech.com</a>' +
      '</div></div>';
    document.documentElement.style.visibility = "visible";
  });
})();
