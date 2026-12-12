import { Link } from "react-router-dom";

function validateForm(e) {
  e.preventDefault(); 

  let isValid = true;

  const username = document.getElementById("username");
  const password = document.getElementById("password");
  const repeatPassword = document.getElementById("repeatPassword");

  const errName = document.getElementById("errmsgforname");
  const errPass = document.getElementById("errmsgforpassword");
  const errRePass = document.getElementById("errmsgforrepassword");

  errName.innerHTML = "";
  errPass.innerHTML = "";
  errRePass.innerHTML = "";

 
  if (username.value.length < 8) {
    errName.innerHTML = "Username must be at least 8 characters";
    errName.style.color = "red";
    isValid = false;
  }


  const passRegex = /^(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,12}$/;
  if (!passRegex.test(password.value)) {
    errPass.innerHTML =
      "Password must be 8–12 chars, 1 digit & 1 special character";
    errPass.style.color = "red";
    isValid = false;
  }


  if (password.value !== repeatPassword.value) {
    errRePass.innerHTML = "Passwords do not match";
    errRePass.style.color = "red";
    isValid = false;
  }

  if (isValid) {
    window.location.href = "/app/dashboard";
  }
}

function Login() {
  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow-lg p-4" style={{ width: "380px" }}>
        <h4 className="text-center mb-4">SPMS Login</h4>

        <form onSubmit={validateForm} noValidate>

          <div className="mb-3">
            <label className="form-label">Role</label>
            <select className="form-select">
              <option>Admin</option>
              <option>Faculty</option>
              <option>Student</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input id="username" className="form-control" />
            <small id="errmsgforname"></small>
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" id="password" className="form-control" />
            <small id="errmsgforpassword"></small>
          </div>

          <div className="mb-4">
            <label className="form-label">Repeat Password</label>
            <input type="password" id="repeatPassword" className="form-control" />
            <small id="errmsgforrepassword"></small>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;
