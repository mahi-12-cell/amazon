import { useState, useContext } from "react";
import classes from "./Signup.module.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth } from "../../Utility/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { ClipLoader } from "react-spinners";
import { DataContext } from "../../components/DataProvider/DataProvider";
import { Type } from "../../Utility/action.type";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState({
    signIn: false,
    signUp: false,
  });

  const [{ user }, dispatch] = useContext(DataContext);
  const navigate = useNavigate();
  const location = useLocation();
  const msg = location.state?.msg || ""; // ✅ get message from ProtectedRoute
  const redirect = location.state?.redirect || "/"; // Where to go after login

  const authHandler = async (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.name;
    setError("");

    if (action === "signin") {
      setLoading((prev) => ({ ...prev, signIn: true }));
      signInWithEmailAndPassword(auth, email, password)
        .then((userInfo) => {
          dispatch({ type: Type.SET_USER, user: userInfo.user });
          navigate(redirect); // ✅ navigate only once
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading((prev) => ({ ...prev, signIn: false })));
    }

    if (action === "signup") {
      setLoading((prev) => ({ ...prev, signUp: true }));
      createUserWithEmailAndPassword(auth, email, password)
        .then((userInfo) => {
          dispatch({ type: Type.SET_USER, user: userInfo.user });
          navigate(redirect); // ✅ navigate only once
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading((prev) => ({ ...prev, signUp: false })));
    }
  };

  return (
    <section className={classes.login}>
      <Link to="/">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          alt="Amazon"
        />
      </Link>

      <div className={classes.login_container}>
        <h1>Sign In</h1>

        {/* ✅ show redirect message if exists */}
        {msg && <p style={{ color: "orange", paddingBottom: "10px", fontWeight: "bold" }}>{msg}</p>}

        <form onSubmit={authHandler}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            name="signin"
            className={classes.login_signInButton}
          >
            {loading.signIn ? <ClipLoader size={15} /> : "Sign In"}
          </button>

          <p>
            By signing-in you agree to the AMAZON FAKE CLONE Conditions of Use.
          </p>

          <button
            type="submit"
            name="signup"
            className={classes.login_registerButton}
          >
            {loading.signUp ? (
              <ClipLoader size={15} />
            ) : (
              "Create your Amazon Account"
            )}
          </button>

          {error && (
            <small style={{ color: "red", paddingTop: "5px" }}>{error}</small>
          )}
        </form>
      </div>
    </section>
  );
}

export default Auth;
