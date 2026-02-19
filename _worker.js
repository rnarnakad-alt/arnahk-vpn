export default {
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const host = url.hostname;
      
      // 1. استخراج الكونفيج
      if (url.pathname === '/config') {
        const link = "vless://5a07c3cb-6be4-4ec5-b3eb-4df6a90820bc@" + host + ":443?encryption=none&security=tls&sni=" + host + "&fp=random&type=ws&host=" + host + "&path=%2F#Arnahk-VPN";
        return new Response(link, { status: 200 });
      }
      
      // 2. التمويه
      return new Response("🕷️ GITHUB BRIDGE SUCCESS! NO MORE 1101!", { status: 200 });

    } catch (err) {
      return new Response("Error: " + err.message, { status: 200 });
    }
  }
};

