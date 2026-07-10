import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Navbar />

      <div className="pt-32 flex items-center justify-center">
        <h1 className="text-5xl font-bold">
          Welcome to Town Cafe ☕
        </h1>
      </div>
    </div>
  );
};

export default Home;