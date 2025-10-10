// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyBlnPRfG9PoXt6lxKG7jea9_mycUqQFaMY',
  authDomain: 'netflixgpt-1d9ef.firebaseapp.com',
  projectId: 'netflixgpt-1d9ef',
  storageBucket: 'netflixgpt-1d9ef.firebasestorage.app',
  messagingSenderId: '70739623275',
  appId: '1:70739623275:web:326d272b0f8e35cf7ae02e',
  measurementId: 'G-PSXPWHYF4K',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
