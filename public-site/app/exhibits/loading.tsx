import CollectionIntro from "../components/CollectionIntro";
import CollectionSkeleton from "../components/CollectionSkeleton";
import styles from "../components/collection.module.css";

export default function ExhibitsLoading() {
  return (
    <main className={styles.page}>
      <CollectionIntro section="exhibits" />
      <div className={`${styles.content} museum-frame`}>
        <CollectionSkeleton section="exhibits" routeLoading />
      </div>
    </main>
  );
}
