import { useState, useEffect } from 'react';
import './App.css'; // Importing your responsive styles
import PostCard from './components/PostCard';
import SearchBar from './components/SearchBar';

function App() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Fetching the JSON file from the public folder 
    fetch('/posts.json')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Error loading data:", err));
  }, []);

  // Search logic [cite: 24]
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-wrapper">
      <h1 className="blog-title">React Blog UI</h1>
      
      {/* Search component handling state [cite: 12, 24] */}
      <SearchBar onSearch={setSearchTerm} />

      {/* Semantic main tag for the responsive grid [cite: 8, 9] */}
      <main className="blog-container">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard 
              key={post.id} 
              title={post.title} 
              category={post.category} 
              description={post.description} 
            />
          ))
        ) : (
          <p>No posts found. Try a different search!</p>
        )}
      </main>
    </div>
  );
}

export default App;