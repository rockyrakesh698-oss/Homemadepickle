document.addEventListener("DOMContentLoaded", () => { const menuToggle = document.getElementById("menuToggle"); const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) { menuToggle.addEventListener("click", () => { navLinks.classList.toggle("active"); });

```

navLinks.querySelectorAll("a").forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");

  });

});

```

}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => { anchor.addEventListener("click", (e) => { const targetId = anchor.getAttribute("href"); const target = document.querySelector(targetId); if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); } }); });

const phoneNumber = "919542366121"; document.querySelectorAll(".btn-order").forEach((button) => { button.addEventListener("click", () => { const item = button.getAttribute("data-item") || "హోమ్ మేడ్ పచ్చడి"; const message = encodeURIComponent( `నమస్కారం మిస్టర్ పికిల్స్, నేను ${item} ఆర్డర్ చేయాలనుకుంటున్నాను.` ); window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank", "noopener"); }); }); });
