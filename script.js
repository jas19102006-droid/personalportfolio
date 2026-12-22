const projects = [
    "Personal Portfolio Website",
    "Student Management System",
    "Online Shopping Website"
];

const list = document.getElementById("projectList");

projects.forEach(project => {
    let p = document.createElement("p");
    p.textContent = project;
    list.appendChild(p);
});

document.getElementById("contactForm")
.addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    try {
        const response = await fetch("/contact", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        });

        const result = await response.json();
        document.getElementById("result").textContent =
            result.message;

        if (response.ok) this.reset();
    } catch (error) {
        document.getElementById("result").textContent =
            "Unable to send message.";
    }
});