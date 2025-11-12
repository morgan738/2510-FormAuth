import axios from "axios";

const Register = () => {
  const register = async (formData) => {
    const username = formData.get("username");
    const password = formData.get("password");
    const user = {
      username,
      password,
    };
    try {
      const { data } = await axios.post(
        "https://auth-api-8ysj.onrender.com/api/users",
        user
      );
      console.log(data);
      alert("Thanks for registering!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form action={register}>
      <h2>Register</h2>
      <label>
        Username:
        <input type="text" name="username" />
      </label>
      <label>
        Password:
        <input type="password" name="password" />
      </label>
      <button type="submit"> Sign Up </button>
    </form>
  );
};

export default Register;
