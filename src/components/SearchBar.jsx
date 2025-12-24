const SearchBar = ({ search, setSearch }) => {
  return (
    <div style={{paddingTop:"80px"}}>
      <input
        className="form-control mb-3"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
