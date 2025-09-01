// utilities/GetSession.js

const GetSession = (key = null) => {
    try {
      if (key) {
        const value = sessionStorage.getItem(key);
        try {
          return JSON.parse(value);
        } catch (e) {
          return value;
        }
      }
  
      const sessionData = {};
      for (let i = 0; i < sessionStorage.length; i++) {
        const k = sessionStorage.key(i);
        const v = sessionStorage.getItem(k);
        try {
          sessionData[k] = JSON.parse(v);
        } catch {
          sessionData[k] = v;
        }
      }
      return sessionData;
    } catch (err) {
      console.error('Error accessing sessionStorage:', err);
      return null;
    }
  };
  
  export default GetSession;
  

//   usage
//   const user = GetSession('user'); // returns the parsed user object
// const email = user?.email;
