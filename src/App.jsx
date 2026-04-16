function App() {
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">
            Oluwanifemi Bankole
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container text-center mt-5">
        <h1>Welcome to My Second React Website</h1>
        <p className="lead">
          Built with React and Vite.
        </p>

        <button className="btn btn-primary">
          Learn More!
        </button>
      </div>

      {/* About Section */}
      <div className="container mt-5">
        <h2>About Me</h2>
        <p>
          My name is Oluwanifemi Bankole. I am passionate about Compter Science & Engineering, AI, and building innovative technology solutions.
        </p>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-container p-3 mt-5">
        2026 Oluwanifemi Bankole
      </footer>

    </div>
  )
}

export default App