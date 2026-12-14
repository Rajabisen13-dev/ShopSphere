import { useState } from "react";

function Login({ onLogin, onCreateAccount, onForgotPassword }) {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <section className="login-section">

      <div className="login-container">

        <div className="login-header">
          <h1>Welcome Back!</h1>
          <p>Login to your ShopSphere account</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                className="show-password-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>
<button
  type="button"
  className="forgot-password-btn"
  onClick={onForgotPassword}
>
  Forgot Password?
</button>
          </div>

          <button type="submit" className="login-submit-btn">
            Login →
          </button>

        </form>

        <div className="login-footer">
          <p>
            Don't have an account?
            <button onClick={onCreateAccount}>
              Create Account
            </button>
          </p>
        </div>

      </div>

    </section>
  );
}

export default Login;