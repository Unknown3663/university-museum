import CollectionIntro from "../components/CollectionIntro";
import CollectionSkeleton from "../components/CollectionSkeleton";
import styles from "../components/collection.module.css";

export default function WorkshopsLoading() {
  return (
    <main className={styles.page}>
      <CollectionIntro section="workshops" />
      <div className={`${styles.content} museum-frame`}>
        <CollectionSkeleton section="workshops" routeLoading />
      </div>
    </main>
  );
}
