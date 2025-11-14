
function loadComplaints() {
  const list = document.getElementById("complaintsList");
  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];

  if (complaints.length === 0) {
    list.innerHTML = `<p style="text-align:center; color:#666;">No complaints submitted yet.</p>`;
    return;
  }

  list.innerHTML = "";
  complaints.forEach((c, index) => {
    const div = document.createElement("div");
    div.className = "complaint-card";
    div.innerHTML = `
      <div class="complaint-header">
        <div>
          <h3>${c.name}</h3>
          <small>${c.email}</small>
        </div>
        <button class="solve-btn" onclick="markAsSolved(${index})">✅ Solved</button>
      </div>
      <p><strong>Category:</strong> ${c.category}</p>
      <p><strong>Message:</strong> ${c.message}</p>
      <p class="timestamp">🕒 ${c.date}</p>
    `;
    list.appendChild(div);
  });
}


function markAsSolved(index) {
  let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  const removed = complaints.splice(index, 1);
  localStorage.setItem("complaints", JSON.stringify(complaints));
  alert(`✅ Complaint by "${removed[0].name}" marked as solved and removed.`);
  loadComplaints();
}


document.getElementById("complaintForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const category = document.getElementById("category").value;
  const message = document.getElementById("message").value;

  const complaint = {
    name,
    email,
    category,
    message,
    date: new Date().toLocaleString()
  };

  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  complaints.push(complaint);
  localStorage.setItem("complaints", JSON.stringify(complaints));

  alert("📩 Complaint submitted successfully!");
  this.reset();
  loadComplaints();
});


document.getElementById("contactForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("📨 Message sent successfully! We’ll get back to you soon.");
  this.reset();
});

window.onload = loadComplaints;
