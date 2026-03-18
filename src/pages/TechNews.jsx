import CategoryPage from '../components/CategoryPage';

export default function TechNews({ toggleBookmark, isBookmarked }) {
  return (
    <CategoryPage
      category="tech"
      title="Technology News"
      color="#00c8a0"
      description="Stay at the bleeding edge — AI breakthroughs, software releases, hardware launches, cybersecurity, blockchain developments, and the latest from Silicon Valley and India's tech ecosystem."
      toggleBookmark={toggleBookmark}
      isBookmarked={isBookmarked}
    />
  );
}
