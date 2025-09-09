/* Mobile Menu Toggle */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("nav ul");
  if(toggle && menu){
    toggle.addEventListener("click", ()=>{
      menu.classList.toggle("active");
    });
  }
});

/* Active Section Highlight on Scroll */
document.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]");
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const id = section.getAttribute("id");
    const link = document.querySelector(`nav ul li a[href="#${id}"]`);
    if(!link) return;
    if(section.offsetTop <= scrollPos && section.offsetTop+section.offsetHeight > scrollPos){
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

/* Form Validation + Anti-bot Honeypot */
function validateForm() {
  const website = document.getElementById("website").value;
  if(website  && website.value !== ""){
    alert("Bot detected! Submission blocked.");
    return false;
  }
  alert("Form submitted successfully!");
  return true;
}
