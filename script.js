const API = "https://68a5b0d72a3deed2960e7566.mockapi.io/todo/users";

const signUpForm = document.getElementById("sign-up-form");
if (signUpForm) {
  signUpForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const firstName = document.querySelector("input[placeholder='First Name']").value;
    const lastName = document.querySelector("input[placeholder='Last Name']").value;
    const email = document.getElementById("sign-up-amail").value;
    const phone = document.getElementById("sign-up-number").value;
    const password = document.getElementById("sign-up-password").value;
    const confirmPass = document.getElementById("sign-up-confirm-pass").value;


    if (!firstName || !lastName || !email || !phone || !password) {
      alert("Error");
      return;
    }

    if (password !== confirmPass) {
      alert("Parol yoki amail tori kelmadi");
      return;
    }

    const user = { firstName, lastName, email, phone, password };

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      if (res.ok) {
        alert("Account yratildi");
        window.location.href = "./pages/signin.html";
      } else {
        alert("account yaratishda muomo");
      }
    } catch (err) {
      console.log(err);
      alert("eror");
    }
  });
}
const signInForm = document.getElementById("sign-in-form");
if (signInForm) {
  signInForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("sign-in-amail").value;
    const password = document.getElementById("sign-in-password").value;

    if (!email || !password) {
      alert("Email yoki paswordni kiriting");
      return;
    }

    try {
      const res = await fetch(API);
      const users = await res.json();

      const user = users.find((u) => u.email === email && u.password === password);

      if (user) {
        alert("Kirishingiz mumkun");
        localStorage.setItem("user", JSON.stringify(user));
        window.location.href = "https://uzuumm.vercel.app/";
      } else {
        alert("Email yoki password xato");
      }
    } catch (err) {
      console.log(err);
      alert("Error!");
    }
  });
}
