import CategoryPage from '../components/CategoryPage';

export default function ScienceNews({ toggleBookmark, isBookmarked }) {
  return (
    <CategoryPage
      category="science"
      title="Science News"
      color="#c084fc"
      description="Explore the universe — discoveries in physics, biology, space exploration, climate science, medical research, and breakthrough innovations that push the boundaries of human knowledge."
      toggleBookmark={toggleBookmark}
      isBookmarked={isBookmarked}
    />
  );
}
