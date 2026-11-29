import React, { useState } from 'react'
import Login_svg from '../../assets/Login-amico.svg';
// import blog_svg from '../../assets/blobanimation.svg';
import { NavLink } from 'react-router-dom';
// import { useFormik } from 'formik';
// import { registerSchema } from './schema';
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'

function Register() {

  const history1 = useNavigate();
  const [img, setImage] = useState(null);

  //for storing the data to sent in backend.
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    cpassword: "",
    role: "",
  });

  let name, value;
  const handleChange = (e) => {
    name = e.target.name;
    value = e.target.value;
    setUser({ ...user, [name]: value })
  }



  // http://localhost:3000/register 
  // {
  //     "username":"faizan",
  //     "email":"user10@gmail.com",
  //     "role":"web developer",
  //     "password":123456,
  //     "cpassword":123456
  //   }
  const PostData = async (e) => {
    e.preventDefault();

    const { username, email, password, cpassword, role } = user;

    const formData = new FormData();

    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("cpassword", cpassword);
    formData.append("role", role);
    formData.append("image", img); // 🔥 VERY IMPORTANT

    const res = await fetch("https://https-github-com-manoojsajjan.onrender.com/register", {
      method: "POST",
      body: formData, // ✅ no JSON
    });

    const data = await res.json();

    if (res.status === 422 || !data) {
      toast.error("Please Fill The Details.");
    } else if (res.status === 421) {
      toast.error("Email is Already Registered");
    } else if (res.status === 420) {
      toast.error("Password is not Matching");
    } else {
      toast.success("Register Successfully");
      history1("/login");
    }
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0])
  }
  const width2 = window.outerWidth;
  return (
    <>
      return (
      <div className="register-page1">

        <div className="register-card1">

          {/* LEFT SIDE */}
          <div className="register-left1">
            <img src={Login_svg} alt="register" />
            <h2>Create Account 🚀</h2>
            <p>Start your coding journey with us</p>
          </div>

          {/* RIGHT SIDE */}
          <div className="register-right1">

            <h1 className="register-title1">Register</h1>

            <form className="register-form1">

              <div className="input-group1">
                <input
                  type="text"
                  name="username"
                  required
                  value={user.username}
                  onChange={handleChange}
                />
                <label>Username</label>
              </div>

              <div className="input-group1">
                <input
                  type="email"
                  name="email"
                  required
                  value={user.email}
                  onChange={handleChange}
                />
                <label>Email</label>
              </div>

              <div className="input-group1">
                <input
                  type="password"
                  name="password"
                  required
                  value={user.password}
                  onChange={handleChange}
                />
                <label>Password</label>
              </div>

              <div className="input-group1">
                <input
                  type="password"
                  name="cpassword"
                  required
                  value={user.cpassword}
                  onChange={handleChange}
                />
                <label>Confirm Password</label>
              </div>

              <div className="input-group1">
                <input
                  type="text"
                  name="role"
                  required
                  value={user.role}
                  onChange={handleChange}
                />
                <label>Profession</label>
              </div>

              <div className="input-group1">
                <input
                  type="file"
                  // name="role"
                  required

                  onChange={handleFileChange}
                />
                <label>Profile Image</label>
              </div>

              <button className="register-btn1" onClick={PostData}>
                Create Account
              </button>

              <p className="login-text1">
                Already have an account?
                <NavLink to="/login"> Login Now</NavLink>
              </p>

            </form>

          </div>

        </div>

      </div>
      )

    </>
  )
}

export default Register
