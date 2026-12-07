const copyButton = document.getElementById("copy-email");
const address = document.getElementById("contact-address");
const status = document.getElementById("contact-status");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(address.value);
    address.hidden = true;
    status.textContent = "Email copied";
  } catch {
    address.hidden = false;
    address.focus();
    address.select();
    status.textContent = "Copy the selected email address.";
  }
});
