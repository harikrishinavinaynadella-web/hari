let booking={name:"",location:"",consultation:"",specialization:"",doctor:"",qualification:"",date:"",time:"",fee:""};
const locations=["Vijayawada","Hyderabad","Guntur","Narasaraopet","Eluru","Visakhapatnam","Tirupati","Nellore","Chennai","Bangalore"];

function continueToApp(){const n=document.getElementById("userName").value.trim();if(!n)return alert("Please enter your name.");booking.name=n;document.getElementById("displayName").textContent=n;document.getElementById("profileName").textContent=n;document.getElementById("loginPage").classList.add("hidden");document.getElementById("appPage").classList.remove("hidden");}

function searchLocation(){const q=document.getElementById("locationSearch").value.toLowerCase();const r=document.getElementById("locationResults");r.innerHTML="";if(!q)return;locations.filter(x=>x.toLowerCase().includes(q)).forEach(x=>{const d=document.createElement("div");d.textContent="📍 "+x;d.onclick=()=>selectLocation(x);r.appendChild(d);});}
function selectLocation(x){booking.location=x;document.getElementById("locationSearch").value=x;document.getElementById("selectedLocation").textContent="📍 "+x;document.getElementById("locationResults").innerHTML="";document.getElementById("summaryLocation").textContent=x;}

function selectConsultation(x,e){document.querySelectorAll(".select-card").forEach(c=>c.classList.remove("selected"));e.classList.add("selected");booking.consultation=x;document.getElementById("summaryConsultation").textContent=x;}
function selectSpecialization(x,e){document.querySelectorAll(".special-card").forEach(c=>c.classList.remove("selected"));e.classList.add("selected");booking.specialization=x;document.getElementById("summarySpecialization").textContent=x;}
function selectDoctor(n,q,f){booking.doctor=n;booking.qualification=q;booking.fee=f;document.getElementById("summaryDoctor").textContent=n;document.getElementById("summaryFee").textContent=f;alert(n+" selected successfully!");}
function selectDate(x,e){document.querySelectorAll(".date-grid button").forEach(b=>b.classList.remove("selected"));e.classList.add("selected");booking.date=x;document.getElementById("summaryDate").textContent=x;}
function selectTime(x,e){document.querySelectorAll(".time-grid button").forEach(b=>b.classList.remove("selected"));e.classList.add("selected");booking.time=x;document.getElementById("summaryTime").textContent=x;}

function confirmAppointment(){
  if(!booking.location)return alert("Please select your location.");
  if(!booking.consultation)return alert("Please select consultation type.");
  if(!booking.specialization)return alert("Please select medical specialization.");
  if(!booking.doctor)return alert("Please select a doctor.");
  if(!booking.date)return alert("Please select appointment date.");
  if(!booking.time)return alert("Please select appointment time.");
  const patientName=document.getElementById("patientName").value.trim(),age=document.getElementById("patientAge").value.trim(),gender=document.getElementById("gender").value,phone=document.getElementById("phone").value.trim();
  if(!patientName||!age||!gender||!phone)return alert("Please complete all required patient details.");
  const id="APT-"+Date.now().toString().slice(-8);
  document.getElementById("appointmentId").textContent=id;
  document.getElementById("confirmDoctor").textContent=booking.doctor;
  document.getElementById("confirmSpecialization").textContent=booking.specialization;
  document.getElementById("confirmLocation").textContent=booking.location;
  document.getElementById("confirmDate").textContent=booking.date;
  document.getElementById("confirmTime").textContent=booking.time;
  localStorage.setItem("appointment",JSON.stringify({...booking,id,patientName,age,gender,phone}));
  showSection("confirmation");
}

function showSection(s){
  ["homeSection","confirmationPage","appointmentsSection","profileSection"].forEach(id=>document.getElementById(id).classList.add("hidden"));
  if(s==="home")document.getElementById("homeSection").classList.remove("hidden");
  if(s==="confirmation")document.getElementById("confirmationPage").classList.remove("hidden");
  if(s==="profile")document.getElementById("profileSection").classList.remove("hidden");
  if(s==="appointments"){document.getElementById("appointmentsSection").classList.remove("hidden");loadAppointments();}
  window.scrollTo({top:0,behavior:"smooth"});
}
function loadAppointments(){const a=JSON.parse(localStorage.getItem("appointment")||"null"),box=document.getElementById("appointmentHistory");if(!a){box.innerHTML='<div class="section"><h2>No appointments yet</h2><p class="muted">Your booked appointments will appear here.</p></div>';return;}box.innerHTML=`<div class="section"><h2>Upcoming Appointment</h2><p>👨‍⚕️ <b>${a.doctor}</b></p><p>🩺 ${a.specialization}</p><p>📍 ${a.location}</p><p>📅 ${a.date}</p><p>⏰ ${a.time}</p><p>💰 ${a.fee}</p><p>🆔 ${a.id}</p></div>`;}
function addCalendar(){const text=`Amulya Hospital Appointment\nDoctor: ${booking.doctor}\nSpecialization: ${booking.specialization}\nLocation: ${booking.location}\nDate: ${booking.date}\nTime: ${booking.time}`;const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/plain"}));a.download="amulya-hospital-appointment.txt";a.click();}


function searchSpecialization(){
  const q=(document.getElementById("specializationSearch").value||"").toLowerCase().trim();
  document.querySelectorAll("#specializationGrid .special-card").forEach(card=>{
    card.style.display = !q || card.dataset.name.toLowerCase().includes(q) ? "" : "none";
  });
}
