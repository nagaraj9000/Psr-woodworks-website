// 1. PSR WOODWORKS WhatsApp నంబర్
const ownerWhatsApp = "917013916274";

// 2. హోమ్ పేజీలో డోర్ ఫోటో కింద క్లిక్ చేస్తే, ఆ పని ఆటోమేటిక్‌గా సెలెక్ట్ అయ్యే కోడ్
window.addEventListener("DOMContentLoaded", function () {
  const urlParams = new URLSearchParams(window.location.search);
  const selectedWork = urlParams.get("work");
  if (selectedWork) {
    const workDropdown = document.getElementById("workType");
    if (workDropdown) {
      workDropdown.value = selectedWork;
    }
  }
});

// 3. ఫారమ్ సబ్మిట్ చేసినప్పుడు WhatsApp కు మెసేజ్ పంపే కోడ్
document.getElementById("bookingForm").addEventListener("submit", function (event) {
  event.preventDefault(); // పేజీ రీలోడ్ అవ్వకుండా ఆపుతుంది

  // కస్టమర్ నింపిన వివరాలను తీసుకోవడం
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const work = document.getElementById("workType").value;
  const address = document.getElementById("customerAddress").value.trim();
  const details = document.getElementById("workDetails").value.trim() || "ప్రత్యేక వివరాలు లేవు";

  // 10 అంకెల ఫోన్ నంబర్ సరిగ్గా ఉందో లేదో తనిఖీ చేయడం
  if (!/^[0-9]{10}$/.test(phone)) {
    alert("దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.");
    return;
  }

  // మీ WhatsApp కు వచ్చే మెసేజ్ ఫార్మాట్
  const message =
    `*PSR WOODWORKS – Carpenter Booking*\n` +
    `----------------------------------\n` +
    `*పేరు (Name):* ${name}\n` +
    `*ఫోన్ (Phone):* ${phone}\n` +
    `*కావాల్సిన పని (Work):* ${work}\n` +
    `*అడ్రస్ (Address):* ${address}\n` +
    `*అదనపు వివరాలు (Details):* ${details}\n` +
    `----------------------------------\n` +
    `_Sent from PSR WOODWORKS Website_`;

  // మెసేజ్‌ను URL ఫార్మాట్‌లోకి మార్చడం
  const encodedMessage = encodeURIComponent(message);

  // WhatsApp లింక్ తయారు చేసి ఓపెన్ చేయడం
  const whatsappURL = `https://wa.me/${ownerWhatsApp}?text=${encodedMessage}`;
  window.open(whatsappURL, "_blank");
});
