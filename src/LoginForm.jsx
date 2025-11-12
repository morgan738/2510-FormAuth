import axios from "axios";

const LoginForm = ({ authenticate }) => {
  const login = async (formData) => {
    const username = formData.get("username");
    const password = formData.get("password");
    const user = {
      username,
      password,
    };
    console.log(user);
    try {
      const { data } = await axios.post(
        "https://auth-api-8ysj.onrender.com/api/login",
        user
      );
      console.log(data);
      window.localStorage.setItem("token", data.token);
      authenticate(window.localStorage.getItem("token"));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form action={login}>
      <h2>Login</h2>
      <label>
        Username:
        <input type="text" name="username" />
      </label>
      <label>
        Password:
        <input type="password" name="password" />
      </label>
      <button type="submit"> Login </button>
    </form>
  );
};

export default LoginForm;
