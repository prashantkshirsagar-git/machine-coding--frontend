import TypingEffect from "./components/TypingEffect";

export default function App() {
  return (
    <div className="App">
      <h2>Typing Effect</h2>

      <TypingEffect text="I'm a Frontend Developer." delay="100" />
    </div>
  );
}
