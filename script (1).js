// Smooth scroll to section

function scrollToSection(id) {

  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

}

// Contact form message

function sendMessage(event) {

  event.preventDefault();

  alert("✅ Thank you! Your message has been sent.");

}