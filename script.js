const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("pageTitle");

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const titles = {
  dashboard: "Dashboard",
  profile: "Profile",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certificates: "Certificates",
  gallery: "Gallery",
  resume: "Resume",
  contact: "Contact"
};

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedPage = button.dataset.page;

    navButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    pages.forEach((page) => {
      page.classList.remove("active");
    });

    document.getElementById(selectedPage).classList.add("active");

    pageTitle.textContent = titles[selectedPage];
    
  });
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  formMessage.textContent = "Your message has been sent successfully!";
  contactForm.reset();
});

const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.querySelector(".close-modal");

function openImage(src){

    modalImage.src = src;

    imageModal.style.display = "flex";

}

closeModal.onclick = function(){

    imageModal.style.display = "none";

}

imageModal.onclick = function(e){

    if(e.target === imageModal){

        imageModal.style.display = "none";

    }

}
closeModal.onclick = closeImage;

imageModal.onclick = function(e){

    if(e.target === imageModal){

        closeImage();

    }

}

