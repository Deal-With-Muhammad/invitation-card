import { site } from "@/lib/site";

// Invitations made without an account keep their private edit keys in the browser,
// under the address they were made at. Browsers don't share that storage between
// addresses, so after the move to enveloved.com the new site sends a browser here
// once (on the old address), this page reads what that browser saved, and hands it
// to https://enveloved.com/import in the link's fragment, which never reaches a server.

export const dynamic = "force-dynamic";

const page = (target: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Enveloved</title>
</head>
<body style="font-family:system-ui,sans-serif;color:#1e2a28;background:#f5f0e6;display:grid;place-items:center;min-height:100vh;margin:0">
<p>One moment…</p>
<script>
(function () {
  var back = new URLSearchParams(location.search).get("back") || "/my";
  if (back.charAt(0) !== "/" || back.charAt(1) === "/" || back.charAt(1) === "\\\\") back = "/my";
  var d = {};
  try {
    d.mine = localStorage.getItem("dwm-invite:mine:v1");
    var draft = localStorage.getItem("dwm-invite:draft:v1");
    if (draft && draft.length < 60000) d.draft = draft;
  } catch (e) {}
  var payload = "";
  try { payload = btoa(unescape(encodeURIComponent(JSON.stringify(d)))); } catch (e) {}
  location.replace(${JSON.stringify(target)} + "/import?to=" + encodeURIComponent(back) + "#d=" + payload);
})();
</script>
</body>
</html>`;

export function GET() {
  return new Response(page(site.url), {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}
