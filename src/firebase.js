import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyCw6CEwgjYE_Nxg6YSt50zCCG2OuaqTnxw",
  authDomain: "sendit-88c3e.firebaseapp.com",
  projectId: "sendit-88c3e",
  storageBucket: "sendit-88c3e.firebasestorage.app",
  messagingSenderId: "355262250000",
  appId: "1:355262250000:web:364a65c67c364fbea29e95",
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export default app
