import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Performance } from "./components/Performance";
import { Problems } from "./components/Problems";
import { Solutions } from "./components/Solutions";
import { Versions } from "./components/Versions";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Problems />
        <Solutions />
        <Performance />
        <Versions />
      </main>
      <Footer />
    </div>
  );
}
