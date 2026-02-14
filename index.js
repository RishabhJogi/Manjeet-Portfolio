
function sendToWhatsApp(e) {
  e.preventDefault();

  console.log("Inside the Send Watspp Function");

  const name = document.querySelector('[name="name"]').value;
  const phone = document.querySelector('[name="phone"]').value;
  const reason = document.querySelector('[name="reason"]').value;
  console.log("Name", name);
  console.log("phone", phone);
  console.log("reason", reason);

  const message =
    `New Contact Request:%0A` +
    `Name: ${name}%0A` +
    `Phone: ${phone}%0A` +
    `Purpose: ${reason}`;

  console.log("Message: ", message);

  const whatsappNumber = "+919109783263"; // Manjeet's number (no +)

  console.log("Whatsapp Number: ", whatsappNumber);

  window.open(
    `https://wa.me/${whatsappNumber}?text=${message}`,
    "_blank"
  );
}

