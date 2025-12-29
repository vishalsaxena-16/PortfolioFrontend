import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-linear-to-t from-blue-100 to-[#2426a0] flex flex-col items-center justify-center p-4">
      {/* Image + Error Text */}
      <div className="text-center">
        <img
          src="./navbar/notFound.png"
          alt="404 Not Found"
          className="max-w-full w-[400px] sm:w-[500px] sm:h-auto mx-auto"
        />
      </div>

      {/* Button */}
      <button
        onClick={() => navigate("/")}
        className="cursor-pointer mt-6 bg-blue-600 hover:bg-dark/80 text-white font-semibold py-2 px-6 rounded-md flex items-center gap-2"
      >
        <span className="text-2xl">←</span> Back to Home
      </button>
    </div>
  );
}
