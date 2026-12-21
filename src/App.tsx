import { useEffect, useState } from "react";
import "./App.css";

type Tab = "Home" | "Web" | "Login";
type Fact = {
  fact: string;
  length: number;
};
function App() {
  
  const [tab, setTab] = useState<Tab>("Home");
  const [fact, setFact] = useState<Fact>();
  const [weblogs, setWeblogs] = useState<Array<Fact>>([]);
  const [loggedin, setLoggedin] = useState<boolean>(false);


  useEffect(() => {
    console.log("EFFECT DETECTED ", tab);
    if (tab === "Web") {
      fetch("https://catfact.ninja/facts").then(async (response) => {
        try {
          if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
          }
          const result = await response.json();
          console.log(result.data);
          setWeblogs(result.data);
        } catch (error) {

          console.error(error.message);

        }
      });
    }
  }, [tab]);



  useEffect(() => {
    if (tab === "Login") {
      fetch("https://catfact.ninja/fact").then(async (response) => {
        try {
          if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
          }
          const result = await response.json();
          console.log("hi", result);
          setFact(result);
        } catch (error) {
          console.error(error.message);
        }
      });
    }
  }, [tab]);


  const switchup = (tab: Tab) => {
    setTab(tab);
  };

  const thelog = () => {
    setLoggedin((prev) => !prev);
    setTab("Login");
  };


  return (
    <main>
      <header className="Header">
        <div className="logo">
          <div className="container">Logo</div>
        </div>
        <div className="navbar">
          <button className="btn" onClick={() => switchup("Home")}>
            Home
          </button>
          <button className="btn" onClick={() => switchup("Web")}>
            Web
          </button>
        </div>
        <div className="login">
          <button className="btn" onClick={() => thelog()}>
            {loggedin === true && "You Are Logged In"}
            {loggedin === false && "You Are Not Logged In"}
          </button>
        </div>
      </header>

      <div className="picture">
        {tab === "Home" && <div>Home</div>}
        {tab === "Web" && (
          <div>
            <ul>
              {weblogs.map((item) => (
                <li>
                  <div>{item.fact}</div>
                  <div>{item.length}</div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "Login" && (
          <div>
            The Fact Is:
            {fact?.fact}
            {fact?.length}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
