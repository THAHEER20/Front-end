// const users=[
//   {name: "Deepak", age:22},
//   {name: "pinky", age: 23},
// ];
// return (
//   <>
// {users.map((user) => (
//   <Roll user={user} />
// )
// )} );
// import Home from "./components/home";
import About from "./components/about";
import Hero from "./components/hero";
import Nav from "./components/nav";
import Footer from "./components/footer";
// import Roll from "./components/roll";

function App() {
  return (
    <>
      <Nav />
      <main className="container">
        <Hero />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;
