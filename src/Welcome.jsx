const Welcome = ({ user, setUser }) => {
  const logOut = () => {
    window.localStorage.removeItem("token");
    setUser({});
  };
  return (
    <div>
      <h1>Welcome {user.username}</h1>
      <button
        onClick={() => {
          logOut();
        }}
      >
        Log Out
      </button>
    </div>
  );
};

export default Welcome;
