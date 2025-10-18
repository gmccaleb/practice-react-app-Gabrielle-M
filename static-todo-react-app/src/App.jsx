import "./App.css";
import Header from "./components/Header";
import ProfileCard from "./components/ProfileCard";
import ProfileContainer from "./components/ProfileContainer";

function App() {
  const user1 = {
    name: "Max",
    age: 27,
    bio: "University Student",
  };

  const userProfiles = [
    { name: "Gabbi", 
      age: 27, 
      bio: "LauncCode Student" },
    {
      name: "Alexis",
      age: 26,
      bio: "LaunchCode Student",
    },
  ];

  return (
    <>
      <div>
        <body>
          <header className="page-header">
            <Header />
          </header>
          <main>
            <div className="profile-container">
              <ProfileCard name={user1.name} age={user1.age} bio={user1.bio} />
            </div>
            <ProfileContainer profiles={userProfiles} />
          </main>
        </body>
      </div>
    </>
  );
}

export default App;
