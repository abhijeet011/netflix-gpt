import { useRef, useState } from 'react';
import Header from './Header';
import { checkValidData } from '../utils/validate';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);
  const dispatch = useDispatch();

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  const handleButtonClick = (e) => {
    e.preventDefault();

    if (isSignInForm) {
      setErrorMessage(
        checkValidData(email.current.value, password.current.value)
      );
    } else {
      setErrorMessage(
        checkValidData(
          email.current.value,
          password.current.value,
          name.current.value
        )
      );
    }
    if (errorMessage) return;

    if (!isSignInForm) {
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then(() => {
          // Wait for the auth state to settle
          const user = auth.currentUser;
          return updateProfile(user, {
            displayName: name.current.value,
            photoURL:
              'https://avatars.githubusercontent.com/u/18085892?s=400&u=dbf6c4df0b368ab6aeb739b136e36394d08d3252&v=4',
          });
        })
        .then(() => {
          console.log('✅ User created and profile updated successfully');
        })
        .catch((error) => {
          console.error('❌ Error:', error);
          setErrorMessage(`${error.code} - ${error.message}`);
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          console.log(user);
          navigate('/browse');

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + '-' + errorMessage);
        });
    }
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
              ref={name}
              placeholder="Full Name"
              className="p-2 my-4 w-full rounded-lg bg-gray-700"
            />
          )}
          <input
            type="text"
            name=""
            ref={email}
            placeholder="Email Address"
            className="p-2 my-4 w-full rounded-lg bg-gray-700"
          />

          <input
            type="password"
            ref={password}
            placeholder="password"
            className="p-2 my-4 w-full rounded-lg bg-gray-700"
          />

          <p className="text-red-500 font-bold text-lg py-2">{errorMessage}</p>
          <button
            className="p-4 my-6 bg-red-700 w-full rounded-lg"
            onClick={(e) => handleButtonClick(e)}
          >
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
