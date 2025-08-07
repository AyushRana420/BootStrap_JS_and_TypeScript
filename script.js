document.getElementById("admissionform").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const Contact = document.getElementById("Contact").value;
    const course = document.getElementById("courses").value;

    let alertBox = document.getElementById("alertBox");
    alertBox.innerHTML = " ";

    let isValid = true;

    if (!name || !email || !Contact || !course) {
        alertBox.innerHTML = `<div class="alert alert-danger">All fields are required!</div>`;
        isValid = false;
    } else if (!email.includes("@")) {
        alertBox.innerHTML = `<div class="alert alert-warning">Invalid Email Format</div>`;
        isValid = false;
    } else if (!/^\d{10}$/.test(Contact)) {
        alertBox.innerHTML = `<div class="alert alert-warning">Contact Number must be 10 digits</div>`;
        isValid = false;
    }

    if (isValid) {
        alertBox.innerHTML = `<div class="alert alert-success">Form submitted successfully</div>`;
        document.getElementById("submittedData").innerHTML = `
            <h5>Submitted Information</h5>
            <ul>
                <li><strong>Name:</strong> ${name}</li>
                <li><strong>Email:</strong> ${email}</li>
                <li><strong>Contact:</strong> ${Contact}</li>
                <li><strong>Course:</strong> ${course}</li>
            </ul>
        `;
        document.getElementById("admissionform").reset();
    }
});
