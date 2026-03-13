function hideAll(){
document.getElementById("home").style.display="none";
document.getElementById("projects").style.display="none";
document.getElementById("resume").style.display="none";
document.getElementById("contact").style.display="none";
}

function showHome(){
hideAll();
document.getElementById("home").style.display="block";
}

function showProjects(){
hideAll();
document.getElementById("projects").style.display="block";
}

function showResume(){
hideAll();
document.getElementById("resume").style.display="block";
}

function showContact(){
hideAll();
document.getElementById("contact").style.display="block";
}