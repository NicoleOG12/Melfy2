

interface SearchBarProps {
  searchText: string;
  setSearchText: (text: string) => void;
  onSearch: () => void;
}

export default function SearchBar({ searchText, setSearchText, onSearch }: SearchBarProps) {
  return (
    <section className="search-bar">
      <input 
        type="text" 
        placeholder="Digite o que procura..." 
        value={searchText}
        onChange={e => setSearchText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && onSearch()}
      />
      <div className="iconsearch" onClick={onSearch} style={{cursor: 'pointer'}}>
        <i className="fas fa-search"></i>
      </div>
    </section>
  );
}
