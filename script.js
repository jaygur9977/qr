
    // Generate QR which points to a special URL
    const url = "https://forms-pxgv.onrender.com"; 
    QRCode.toCanvas(document.getElementById('qrcode'), url, function (error) {
      if (error) console.error(error);
    });

    // Popup trigger when visiting /scan
    if (window.location.pathname === "/scan") {
      document.getElementById("popup").style.display = "block";
    }

    // Send message to backend
    async function sendMessage() {
      const msg = document.getElementById("msg").value;
      await fetch("/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: msg })
      });
      alert("Message sent!");
    }