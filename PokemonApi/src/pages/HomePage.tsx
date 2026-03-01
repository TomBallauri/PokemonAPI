import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Cards } from '../components/Cards';

export const HomePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  return <Cards searchQuery={searchQuery} />;
};