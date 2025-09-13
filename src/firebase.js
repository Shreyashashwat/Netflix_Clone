// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword ,getAuth,signInWithEmailAndPassword, signOut} from "firebase/auth";
import {addDoc, collection ,getFirestore} from "firebase/firestore";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAbhze0WIbL9rmewDbehW0d-5g2lNSbr2A",
  authDomain: "netflix-clone-1a750.firebaseapp.com",
  projectId: "netflix-clone-1a750",
  storageBucket: "netflix-clone-1a750.firebasestorage.app",
  messagingSenderId: "759380317731",
  appId: "1:759380317731:web:68d4df3a67111793328396"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);
const signup= async(name,email,password)=>{
  try {
    const res=await  createUserWithEmailAndPassword(auth,email,password);
    console.log(res.user.uid)
    const user= res.user;
    await addDoc(collection(db,"users"),{
      uid:user.uid,
      name,
      authProvider:"local",
      email,
    })
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split("-").join(""))

    
  }
}
const login=async(email,password)=>{
  try{
    await signInWithEmailAndPassword(auth,email,password)

  }catch(error){
    console.log(error)
    toast.error(error.code.split('/')[1].split("-").join(" "))

  }

}
const logout=()=>{
  try {
    signOut(auth)
  } catch (error) {
    console.log(error)
    
  }
}
export {auth,db,login,logout,signup}