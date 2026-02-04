
import Navbar from './components/Navbar';
import StatHeader from './components/Stats';
import MiddleSection from './components/MiddleSection';
import BottomSection from './components/BottomSection';

function App() {
  return (
    <div className="min-h-screen bg-background-darker p-4 lg:p-8 font-sans">
      <div className="max-w-[1600px] mx-auto bg-background rounded-[60px] shadow-2xl overflow-hidden border border-white/20">
        <Navbar />
        <main>
          <StatHeader />
          <MiddleSection />
          <BottomSection />
        </main>
      </div>
    </div>
  );
}

export default App;
