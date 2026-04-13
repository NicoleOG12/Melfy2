import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    onSearch: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, onSearch }) => {
    return (
        <div className="flex items-center w-full max-w-[400px] bg-white rounded-full shadow-lg overflow-hidden border-2 border-transparent transition-all duration-300 focus-within:border-mellow-yellow-400 group">
            <input
                type="text"
                placeholder="Digite o que procura..."
                className="flex-1 py-3 px-6 outline-none text-cosy-brown-700 bg-transparent placeholder:text-cosy-brown-300 font-medium"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSearch()}
            />
            <button
                onClick={onSearch}
                className="bg-mellow-yellow-400 p-3 h-full aspect-square flex items-center justify-center transition-all duration-300 hover:bg-mellow-yellow-500 text-cosy-brown-700 group-focus-within:scale-105 active:scale-95"
            >
                <Search className="w-5 h-5" />
            </button>
        </div>
    );
};

export default SearchBar;
