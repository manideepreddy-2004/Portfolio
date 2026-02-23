const data = {
  summary: "Motivated CSE (AI & ML) student with experience in ML deployment, data science and GenAI projects.",

  about: "I'm currently pursuing B.Tech 3rd year in Computer Science (AI & ML) at Samskruthi Engineering College with a CGPA of 7.95.",

  linkedin: "https://linkedin.com/in/manideepreddy-manda-00999b2a2",
  github: "https://github.com/manideepreddy-2004"
};

document.getElementById("summary").innerText = data.summary;
document.getElementById("about").innerText = data.about;
document.getElementById("linkedin").href = data.linkedin;
document.getElementById("github").href = data.github;