import { useState } from 'react';
import Header from './Header';

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div>
      <Header />
      <div>
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/d44b8e7c-e52b-45bc-9568-7d009f91c9ee/web/IN-en-20250929-TRIFECTA-perspective_82a31bf9-6c15-4866-9ba4-fed503316d1d_large.jpg"
          alt=""
        />
      </div>
      <div className="flex justify-center">
        <form
          action=""
          className="w-3/12 bg-black/70  my-36 absolute top-0 text-white p-12"
        >
          <h1 className="font-bold text-3xl py-4">
            {isSignInForm ? 'Sign In' : 'Sign Up'}
          </h1>
          {!isSignInForm && (
            <input
              type="text"
              name=""
              id=""
              placeholder="Full Name"
              className="p-2 my-4 w-full rounded-lg bg-gray-700"
            />
          )}
          <input
            type="text"
            name=""
            id=""
            placeholder="Email Address"
            className="p-2 my-4 w-full rounded-lg bg-gray-700"
          />

          <input
            type="password"
            placeholder="password"
            className="p-2 my-4 w-full rounded-lg bg-gray-700"
          />
          <button className="p-4 my-6 bg-red-700 w-full rounded-lg">
            {isSignInForm ? 'Sign In' : 'Sign Up'}
          </button>
          <p className="py-4 cursor-pointer" onClick={toggleSignInForm}>
            {isSignInForm
              ? 'Already registered Sign In Now'
              : 'New to Netflix? Sign Up Now'}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
