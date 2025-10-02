// Dummy memberships
const memberships = [
  { name: "Basic Plan", price: "$20/month", desc: "Access to gym equipment." },
  { name: "Standard Plan", price: "$40/month", desc: "Gym + group classes." },
  { name: "Premium Plan", price: "$60/month", desc: "Gym + classes + personal trainer." }
];

// Render memberships
function renderMemberships() {
  const container = document.getElementById("membershipList");
  container.innerHTML = "";
  memberships.forEach(m => {
    let div = document.createElement("div");
    div.className = "membership";
    div.innerHTML = `<h3>${m.name}</h3><p>${m.desc}</p><p><b>${m.price}</b></p>
      <button onclick="applyMembership('${m.name}')">Apply</button>`;
    container.appendChild(div);
  });
}

// Section switching
function showSection(id){
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Membership apply
function applyMembership(name){
  let user = localStorage.getItem("loggedInUser");
  if(!user){ alert("Please login first."); openLoginModal(); return; }
  localStorage.setItem(user+"_membership", name);
  document.getElementById("appliedSection").style.display="block";
  document.getElementById("selectedMembership").innerText = name;
  alert(`You applied for ${name}`);
}

// Login/Register modal
const modal = document.getElementById("loginModal");
function openLoginModal(){ modal.style.display="flex"; }
function closeLoginModal(){ modal.style.display="none"; }
window.onclick = (e)=> { if(e.target == modal) modal.style.display="none"; };

// Auth system
let isRegistering = false;

function switchToRegister(){
  isRegistering=true;
  document.getElementById("modalTitle").innerText="Register";
  document.getElementById("authBtn").setAttribute("onclick","register()");
  document.getElementById("authBtn").innerText="Register";
  document.getElementById("toggleAuth").innerHTML=`Already have an account? <a href="#" onclick="switchToLogin()">Login here</a>`;
}

function switchToLogin(){
  isRegistering=false;
  document.getElementById("modalTitle").innerText="Login";
  document.getElementById("authBtn").setAttribute("onclick","login()");
  document.getElementById("authBtn").innerText="Login";
  document.getElementById("toggleAuth").innerHTML=`Don't have an account? <a href="#" onclick="switchToRegister()">Register here</a>`;
}

function register(){
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;
  if(!u||!p){ alert("Fill all fields"); return; }
  if(localStorage.getItem(u)){ alert("User exists!"); return; }
  localStorage.setItem(u,p);
  alert("Registered! Login now.");
  switchToLogin();
}

function login(){
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;
  let stored = localStorage.getItem(u);
  if(stored && stored===p){
    localStorage.setItem("loggedInUser",u);
    modal.style.display="none";
    updateUI();
  } else { alert("Invalid username/password"); }
}

function logout(){
  localStorage.removeItem("loggedInUser");
  updateUI();
}

function updateUI(){
  let user = localStorage.getItem("loggedInUser");
  if(user){
    document.getElementById("loginBtn").style.display="none";
    document.getElementById("logoutBtn").style.display="inline";
    document.getElementById("workoutTab").style.display="inline";
    document.getElementById("dietTab").style.display="inline";

    document.getElementById("appliedSection").style.display="block";
    let plan = localStorage.getItem(user+"_membership");
    document.getElementById("selectedMembership").innerText = plan?plan:"None";
  } else {
    document.getElementById("loginBtn").style.display="inline";
    document.getElementById("logoutBtn").style.display="none";
    document.getElementById("workoutTab").style.display="none";
    document.getElementById("dietTab").style.display="none";
    document.getElementById("appliedSection").style.display="none";
  }
}

// Workout
function addWorkout(){
  let ex=document.getElementById("exerciseInput").value;
  let dur=document.getElementById("durationInput").value;
  let cal=document.getElementById("caloriesInput").value;
  if(!ex||!dur||!cal) return;
  let arr=JSON.parse(localStorage.getItem("workouts")||"[]");
  arr.push({ex,dur,cal});
  localStorage.setItem("workouts",JSON.stringify(arr));
  loadWorkout();
}
function loadWorkout(){
  let ul=document.getElementById("workoutList"); ul.innerHTML="";
  let arr=JSON.parse(localStorage.getItem("workouts")||"[]");
  arr.forEach((w,i)=>{
    let li=document.createElement("li");
    li.innerHTML=`${w.ex} - ${w.dur} - ${w.cal} cal <button onclick="removeWorkout(${i})">X</button>`;
    ul.appendChild(li);
  });
}
function removeWorkout(i){
  let arr=JSON.parse(localStorage.getItem("workouts")||"[]"); arr.splice(i,1);
  localStorage.setItem("workouts",JSON.stringify(arr)); loadWorkout();
}

// Diet
function addDiet(){
  let meal=document.getElementById("mealInput").value;
  let goal=document.getElementById("goalInput").value;
  if(!meal||!goal) return;
  let arr=JSON.parse(localStorage.getItem("diets")||"[]");
  arr.push({meal,goal});
  localStorage.setItem("diets",JSON.stringify(arr));
  loadDiet();
}
function loadDiet(){
  let ul=document.getElementById("dietList"); ul.innerHTML="";
  let arr=JSON.parse(localStorage.getItem("diets")||"[]");
  arr.forEach((d,i)=>{
    let li=document.createElement("li");
    li.innerHTML=`${d.meal} - Goal: ${d.goal} <button onclick="removeDiet(${i})">X</button>`;
    ul.appendChild(li);
  });
}
function removeDiet(i){
  let arr=JSON.parse(localStorage.getItem("diets")||"[]"); arr.splice(i,1);
  localStorage.setItem("diets",JSON.stringify(arr)); loadDiet();
}

// Initialize
renderMemberships();
updateUI();
loadWorkout();
loadDiet();
