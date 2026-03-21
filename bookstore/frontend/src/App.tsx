import BookList from './components/BookList';

function App() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand mb-0 h1">📖 Online Bookstore</span>
      </nav>
      <BookList />
    </div>
  );
}

export default App;
