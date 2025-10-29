document.getElementById("pirepForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    pilot: document.getElementById("pilot").value,
    from: document.getElementById("from").value,
    to: document.getElementById("to").value,
    aircraft: document.getElementById("aircraft").value
  };

  try {
    await fetch("https://script.google.com/macros/s/AKfycbwiAD5xm0zovnGdDaQ1KpZHGhprKFPK4gnsutmCG75YL_iinnx1UNGdbJrcQyKbtd2p/exec", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" }
    });
    alert("✅ PIREP submitted successfully!");
    e.target.reset();
  } catch {
    alert("⚠️ Failed to submit PIREP. Check your connection or script URL.");
  }
});
