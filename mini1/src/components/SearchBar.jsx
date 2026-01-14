const SearchBar = ({ onSearch }) => {
  return (
    <div style={{ margin: '20px 0', textAlign: 'center' }}>
      <input
        type="text"
        placeholder="Search posts by title..."
        onChange={(e) => onSearch(e.target.value)}
        style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
      />
    </div>
  );
};

export default SearchBar;