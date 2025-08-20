import Header from "./Header";

const Login = () => {
  return (
    <div>
      <Header />
      <div >
        <img className="absolute w-full h-screen bg-gradient-to-bl from-black to-transparent"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/AU-en-20250721-TRIFECTA-perspective_da123fa7-97c7-4ec2-8506-e42879b3e923_large.jpg"
          alt="Netflix Background"
        />
      </div>
      <form className="absolute opacity-80 bg-black p-4 rounded-lg mx-auto top-1/3 w-1/3 right-0 left-0 text-white">
        <h1 className="font-bold text-3xl mb-4 p-4">Login</h1>
        
        <input type="email" placeholder="Email" className="w-full p-2 mb-6 rounded bg-gray-500" />
        
        <input type="password" placeholder="Password" className="w-full p-2 mb-6 rounded bg-gray-500" />
        <button type="submit" className="w-full bg-red-600 text-white p-2 rounded hover:bg-red-800">
          Login 
          </button>
        <p className="text-white mt-4">Don't have an account? <a className="text-blue-500 cursor-pointer">Sign Up</a></p>
      </form>
    </div>
  );
};
export default Login;
