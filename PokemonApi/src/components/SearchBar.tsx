import React from 'react';
import { useSearchParams } from 'react-router-dom';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  placeholder = "Enter a pokemon name",
  onSearch 
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchValue = searchParams.get('search') || '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }

    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className="SearchBar">
      <input
        type="text"
        placeholder={placeholder}
        onChange={handleChange}
        value={searchValue}
      />
    </div>
  );
};
