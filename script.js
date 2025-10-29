document.getElementById("pirepForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  // Collect data from the form fields
  const data = {
    pilot: document.getElementById("pilot").value,
    from: document.getElementById("from").value,
    to: document.getElementById("to").value,
    aircraft: document.getElementById("aircraft").value,
    flightNumber: document.getElementById("flightNumber").value,
    hours: document.getElementById("hours").value
  };

  try {
    // Send the data to your Google Apps Script URL
    await fetch("https://script.google.com/macros/s/AKfycbxLlV0vkoC7vLUX3MTwgSFTxDgPpX5eKZ5opmJAqXj-PhCzF_cIbbSM7kWIw3RyWvAo/exec", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" }
    });

    // Alert success
    alert("✅ PIREP submitted successfully!");
    e.target.reset();
  } catch (err) {
    console.error("Error submitting PIREP:", err);
    alert("⚠️ Failed to submit PIREP. Check your internet or script URL.");
  }
});

