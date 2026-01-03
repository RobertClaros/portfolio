import HeroSection from "./components/HeroSection";
import ProjectGrid from "./components/ProjectGrid";
import ChatWrapper from "./components/ChatWrapper"; // ✅ usamos el wrapper

export default function Home() {
  return (
    <>
      {/* Chat solo se carga en cliente gracias al wrapper */}
      <ChatWrapper />
      <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-black to-black opacity-50 z-0"></div>
        <div className="z-10">
          <HeroSection />
          <ProjectGrid />
        </div>
      </main>
    </>
  );
}
