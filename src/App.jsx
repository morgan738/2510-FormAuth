import LoginForm from "./LoginForm";
import { useState, useEffect } from "react";
import axios from "axios";
import Welcome from "./Welcome";
import Register from "./Register";

function App() {
  //const [token, setToken] = userState("")
  const [user, setUser] = useState({});

  const authenticate = async () => {
    try {
      const token = window.localStorage.getItem("token");
      if (!token) {
        throw new Error("No token found");
      }
      const { data } = await axios.get(
        "https://auth-api-8ysj.onrender.com/api/me",
        {
          headers: {
            Authorization: `${window.localStorage.getItem("token")}`,
          },
        }
      );

      console.log(data);
      setUser(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const logginInToken = window.localStorage.getItem("token");
    if (logginInToken) {
      authenticate();
    }
  }, [user.id]);

  return (
    <div>
      {user.id ? (
        <Welcome user={user} setUser={setUser} />
      ) : (
        <div>
          <h1>Please Login!</h1>
          <LoginForm authenticate={authenticate} />
          <h1>OR</h1>
          <Register />
        </div>
      )}
    </div>
  );
}

export default App;
