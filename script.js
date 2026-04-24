let results = {
  "101": 85,
  "102": 35
};

let announcements = [
  "Exam starts May 10",
  "Fee last date April 30"
];

// LOGIN
function login(){
  let role = document.getElementById("role").value;

  document.getElementById("login").style.display = "none";

  if(role === "student"){
    document.getElementById("student").style.display = "block";
    loadAnnouncements();
  } else {
    document.getElementById("admin").style.display = "block";
  }
}

// STUDENT NAVIGATION
function showStudent(id){
  ["profile","results","ann"].forEach(sec=>{
    document.getElementById(sec).style.display = "none";
  });

  document.getElementById(id).style.display = "block";
}

// RESULT
function getResult(){
  let ht = document.getElementById("ht").value;
  let res = document.getElementById("result");

  if(results[ht]){
    let marks = results[ht];
    let status = marks >= 40 ? "Pass" : "Fail";

    res.innerHTML = `
      <p>Marks: ${marks}</p>
      <p class="${status==='Pass'?'pass':'fail'}">${status}</p>
    `;
  } else {
    res.innerHTML = "Result Not Found";
  }
}

// ADMIN - ADD RESULT
function addResult(){
  let ht = document.getElementById("aht").value;
  let m = document.getElementById("marks").value;

  results[ht] = Number(m);
  alert("Result Added");
}

// ADMIN - ADD ANNOUNCEMENT
function addAnn(){
  let text = document.getElementById("newAnn").value;

  announcements.push(text);
  alert("Announcement Added");
}

// LOAD ANNOUNCEMENTS
function loadAnnouncements(){
  let ul = document.getElementById("annList");
  ul.innerHTML = "";

  announcements.forEach(a=>{
    let li = document.createElement("li");
    li.textContent = a;
    ul.appendChild(li);
  });
}