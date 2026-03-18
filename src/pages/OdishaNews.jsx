import CategoryPage from '../components/CategoryPage';

export default function OdishaNews({ toggleBookmark, isBookmarked }) {
  return (
    <CategoryPage
      category="odisha"
      title="Odisha News"
      color="#e0a800"
      description="Local news from the land of Lord Jagannath — covering Bhubaneswar, Cuttack, Puri, state politics, culture, tribal affairs, and development stories from across Odisha."
      queryOverride="Odisha Bhubaneswar Cuttack Puri news"
      toggleBookmark={toggleBookmark}
      isBookmarked={isBookmarked}
    />
  );
}
