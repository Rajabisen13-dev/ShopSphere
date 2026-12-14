import { useState } from "react";

function ForgotPassword({ onBackToLogin }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);
  };

  return (
    <section className="login-section">
      <div className="login-container">

        <div className="login-header">
          <span className="section-tag">ACCOUNT RECOVERY</span>
          <h1>Forgot Password?</h1>
          <p>
            Enter your registered email to reset your password.
          </p>
        </div>

        {submitted ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">✉️</div>
            <h3>Request Submitted!</h3>
            <p>
              If this email is registered, you will receive
              password reset instructions.
            </p>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="login-submit-btn"
            >
              Send Reset Link →
            </button>

          </form>
        )}

        <div className="login-footer">
          <p>
            Remember your password?
            <button type="button" onClick={onBackToLogin}>
              Back to Login
            </button>
          </p>
        </div>

      </div>
    </section>
  );
}

export default ForgotPassword;