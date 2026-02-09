function bookingConfirm(){
var patientName = document.getElementById("patientName").value;
var patientPhone =document.getElementById("patientPhone").value;
var patientEmail =document.getElementById("patientEmail").value;
var patientDoctr =document.getElementById("doctor").value;
var patientOpDate=document.getElementById("appointmentDate").value;
var patientTime =document.getElementById("appointmentTime").value;
var patientProb=document.getElementById("problem").value;
var currentTime =moment().format('MMMM Do YYYY, h:mm:ss a');

if(patientName === "" || patientPhone === "" || patientEmail === "" || patientDoctr === "" || patientOpDate === "" || patientTime === "" || patientProb ===""){
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "fil the form",
  
});
}
document.getElementById("pName").innerHTML = patientName;
document.getElementById("tName").innerHTML=patientPhone;
document.getElementById("eName").innerHTML=patientEmail;
document.getElementById("dName").innerHTML=patientDoctr;
document.getElementById("dateName").innerHTML=patientOpDate;
document.getElementById("timeName").innerHTML=patientTime;
document.getElementById("problemName").innerHTML=patientProb;
document.getElementById("livetime").innerHTML = `This oppointment is book on ${currentTime}`;
document.getElementById("card").style.display = "block";
document.getElementById("box").style.display = "none";

}
function backToForm(){
    document.getElementById("box").style.display = "block";
    document.getElementById("card").style.display = "none";

}
function preview(){
    var patientName = document.getElementById("patientName").value;
var patientPhone =document.getElementById("patientPhone").value;
var patientEmail =document.getElementById("patientEmail").value;
var patientDoctr =document.getElementById("doctor").value;
var patientOpDate=document.getElementById("appointmentDate").value;
var patientTime =document.getElementById("appointmentTime").value;
var patientProb=document.getElementById("problem").value;
var currentTime =moment().format('MMMM Do YYYY, h:mm:ss a');
document.getElementById("pName").innerHTML = patientName;
document.getElementById("tName").innerHTML=patientPhone;
document.getElementById("eName").innerHTML=patientEmail;
document.getElementById("dName").innerHTML=patientDoctr;
document.getElementById("dateName").innerHTML=patientOpDate;
document.getElementById("timeName").innerHTML=patientTime;
document.getElementById("problemName").innerHTML=patientProb;
document.getElementById("livetime").innerHTML = `This oppointment is book on ${currentTime}`;
document.getElementById("card").style.display = "block";
document.getElementById("box").style.display = "none";

}