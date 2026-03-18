import CategoryPage from '../components/CategoryPage';

export default function WorldNews({ toggleBookmark, isBookmarked }) {
  return (
    <CategoryPage
      category="world"
      title="World News"
      color="#ff4444"
      description="Comprehensive coverage of international events, geopolitics, diplomacy, global conflicts, and cross-border stories shaping our world today."
      toggleBookmark={toggleBookmark}
      isBookmarked={isBookmarked}
    />
  );
}
