import Navigation from '../components/Navigation';

export default function FreeTrialPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Video Background - black for now */}
      <div className="absolute inset-0 bg-black z-0"></div>

      <Navigation />

      <div className="relative z-10 container mx-auto px-6 py-32">
        <h1 className="text-5xl font-bold text-white mb-6">Free Trial</h1>
        <p className="text-white text-lg">Start your free trial and create amazing videos today!</p>
      </div>
    </main>
  );
}

