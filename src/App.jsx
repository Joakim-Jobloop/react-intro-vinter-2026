import { TitleDemo } from "./components/demo/TitleDemo";
import { Header } from "./components/layout/Header";

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <div className="intro">
          <h1>Introduction to React</h1>
          <p>
            React is a JavaScript library for building user interfaces out of
            small, reusable pieces called <strong>components</strong>. Scroll
            down and play with each example, then open the file shown on the
            card to see how it works.
          </p>
        </div>
        <TitleDemo />
      </main>
    </>
  );
}

export default App;
