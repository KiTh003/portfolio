emailjs.init("bxrW6kS67mmlitjPy"); // Replace with your Public Key

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent page reload
  const formData = new FormData(e.target);
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");
  emailjs
    .send("service_4s009oq", "template_m132nie", { // Replace with your service_id and template_id
      from_name: name,
      reply_to: email,
      message: message,
    })
    .then((response) => {
      Swal.fire({
        icon: "success",
        title: "Message Sent! PLEASE DO NOT SPAM!!!",
        text: "Your message has been successfully sent. PLEASE DO NOT SPAM!!!. We will contact you soon.",
      });
      e.target.reset(); // Reset form after submission
    })
    .catch((error) => {
      Swal.fire({
        icon: "error",
        title: "Failed to Send Message",
        text: "Please try again later.",
      });
      console.error("Error:", error);
    });
});