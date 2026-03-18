import CategoryPage from '../components/CategoryPage';

export default function NationalNews({ toggleBookmark, isBookmarked }) {
  return (
    <CategoryPage
      category="national"
      title="National News"
      color="#4da3ff"
      description="All the important news from across India — politics, economy, sports, culture, infrastructure, and policy updates that affect Indian citizens."
      queryOverride="India news today"
      toggleBookmark={toggleBookmark}
      isBookmarked={isBookmarked}
    />
  );
}
