import { FrameDemo } from './components/FrameDemo';
import { Header } from './components/Header';
import { Features } from './components/Features';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-white">LikeLoot</h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              A Farcaster Frame that allows users to tip creators with a simple 'like' action
            </p>
          </div>
          
          <FrameDemo />
          <Features />
        </div>
      </main>
    </div>
  );
}
