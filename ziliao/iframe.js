var firefoxMatch = navigator.userAgent.match(/Firefox\/([0-9.]+)/);
// Extra height in px to add to iframe in Firefox browsers.
var FFextraHeight = firefoxMatch ? 16 : 0;

function dyniframesize(iframename) {
  var pTar = document.getElementById ? document.getElementById(iframename) : null;
  if (!pTar && typeof window[iframename] !== "undefined") {
    pTar = window[iframename];
  }
  if (!pTar || window.opera) {
    return;
  }

  var fallbackHeight = parseInt(pTar.getAttribute("height"), 10);
  if (!fallbackHeight || fallbackHeight < 320) {
    fallbackHeight = 900;
  }

  pTar.style.display = "block";
  pTar.style.width = "100%";
  pTar.style.minHeight = fallbackHeight + "px";

  function applyHeight() {
    var doc = pTar.contentDocument || (pTar.contentWindow && pTar.contentWindow.document) || pTar.Document;
    if (!doc) {
      pTar.style.height = fallbackHeight + "px";
      return;
    }

    var body = doc.body;
    var html = doc.documentElement;
    var measuredHeight = Math.max(
      body ? body.scrollHeight : 0,
      body ? body.offsetHeight : 0,
      html ? html.scrollHeight : 0,
      html ? html.offsetHeight : 0
    );

    if (!measuredHeight || measuredHeight < 120) {
      measuredHeight = fallbackHeight;
    }

    pTar.style.height = (measuredHeight + FFextraHeight) + "px";
  }

  applyHeight();
  window.setTimeout(applyHeight, 100);
  window.setTimeout(applyHeight, 500);
  window.setTimeout(applyHeight, 1200);

  if (pTar.contentWindow) {
    try {
      pTar.contentWindow.addEventListener("load", applyHeight);
    } catch (e) {
      // Ignore cross-context/event binding failures and keep the fallback height.
    }
  }
}