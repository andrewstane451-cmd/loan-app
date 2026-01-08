import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      navigate("/dashboard");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  if (!showSplash) return null;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Top white section with logo */}
      <div className="flex-1 flex items-center justify-center bg-white relative z-10">
        <h1 className="text-4xl font-bold">
          <span className="text-[#1e4b9e]">Eco</span>
          <span className="text-[#e53935]">Cash</span>
        </h1>
      </div>
      
      {/* Bottom blue section with curved top */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 bg-[#1e4b9e]">
          <div 
            className="absolute -top-20 left-0 right-0 h-40 bg-white"
            style={{
              borderBottomLeftRadius: "50% 100%",
              borderBottomRightRadius: "50% 100%",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;
