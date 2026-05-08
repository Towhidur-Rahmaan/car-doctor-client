import { useEffect } from "react";

const GlobalEffects = () => {
  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;

      document.documentElement.style.setProperty("--mouse-x", `${x}%`);
      document.documentElement.style.setProperty("--mouse-y", `${y}%`);
    };

    window.addEventListener("mousemove", handleMove);

    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* mouse glow */}
      <div
        className="absolute w-[600px] h-[600px] bg-orange-500/10 blur-[180px] rounded-full"
        style={{
          left: "var(--mouse-x)",
          top: "var(--mouse-y)",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* ambient glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,115,0,0.08),transparent_60%)]" />
    </div>
  );
};

export default GlobalEffects;
