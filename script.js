const projects = [
  { title: "Bio Page", description: "My first HTML and CSS page.", category: "HTML" },
  { title: "Responsive Nav", description: "A flexbox nav bar that adapts.", category: "CSS" },
  { title: "Grid Gallery", description: "Cards laid out with CSS Grid.", category: "CSS" },
  { title: "Contact Form", description: "A form with validation.", category: "HTML" }
  
];

 
const grid = document.querySelector("#projectsGrid");
 
projects.forEach(function (project) {
  const card = document.createElement("div");
  card.className = "project-card";
  card.innerHTML = "<h3>" + project.title + "</h3><p>" + project.description + "</p>";
  grid.appendChild(card);
});

const form = document.querySelector("#contactForm");
const message = document.querySelector("#formMessage");
 
form.addEventListener("submit", function (event) {
  event.preventDefault();
 
  const name = document.querySelector("#name").value.trim();
  const text = document.querySelector("#message").value.trim();
 
  if (name === "" || text.length < 10) {
    message.textContent = "Please enter your name and a message of at least 10 characters.";
    return;
  }
 
  message.textContent = "Thanks, " + name + "! Your message was received.";
  form.reset();
});



function displayProjects(projectList){

const grid = document.getElementById("projectsGrid");

grid.innerHTML = "";

projectList.forEach(project => {

const card = document.createElement("div");
card.classList.add("project-card");

card.innerHTML = `
<h3>${project.title}</h3>
<p>${project.description}</p>
<p><strong>${project.category}</strong></p>
`;

grid.appendChild(card);

});
}


displayProjects(projects);

function filterProjects(category){

if(category === "All"){
displayProjects(projects);
}
else{
const filtered = projects.filter(
project => project.category === category
);

displayProjects(filtered);
}

}


const messageBox = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageBox.addEventListener("input", () => {

charCount.textContent =
messageBox.value.length + " characters";
});


const darkModeBtn =
document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

});
