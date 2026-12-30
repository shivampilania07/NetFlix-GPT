import { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  return (
    <div className="">
      <Header />
      <div className="absolute">
        <img
          className=""
          src="https://assets.nflxext.com/ffe/siteui/vlv3/3e930738-382a-40ff-ab25-94d9e4955206/web/IN-en-20261221-TRIFECTA-perspective_30475b52-5a55-4a74-a2cd-92316e3ef0dd_large.jpg"
          alt="Netflix Background"
        />
      </div>
      <form className="w-3/12  absolute  p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-75">
        <h1 className="text-3xl font-bold py-4 mb-8">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>
        <input
          type="text"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-600"
        />
        {!isSignInForm ? (
          <input
            type="name"
            placeholder="Enter Name"
            className="p-4 my-4 w-full bg-gray-600"
          />
        ) : null}

        <input
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-600"
        />
        <button className="p-4 my-6 bg-red-700 w-full rounded-lg">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="py-6 cursor-pointer" onClick={toggleSignInForm}>
          {isSignInForm
            ? "New to Netflix? SignUp Now"
            : "Already have an account? SignIn Now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
