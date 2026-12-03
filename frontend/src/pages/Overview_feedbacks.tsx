import { useState, useEffect } from "react";
import type { Comments } from "../types/Comments";
import EditFeedbacks from "../components/EditFeedbacks";
import styles from "../styles/Overview_feedbacks.module.css";

function Overview_feedbacks() {
  const [feedbacks, setFeedbacks] = useState<Comments[]>([]);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:30000/feedbacks`);
      const cleanData = (await rawData.json()) as Comments[];
      setFeedbacks(cleanData);
    }
    fetchData();
  }, [feedbacks]); //useEffect triggers at which condition? Here we trigger useEffect everytime feedbacks is modified (it happens through the component EditFeebacks)

  return (
    <section className={styles.overview_section}>
      <h2 className={styles.main_title}>Overview Feedbacks</h2>

      <p className={styles.subtitle}>
        Explore firsthand experiences shared by our community. Discover how
        people experienced earthquakes in different locations and learn more
        about their observations.
      </p>

      <ul className={styles.feedbaks_list}>
        {feedbacks.map((comment) => {
          return (
            <li className={styles.feedbaks_item} key={comment.id}>
              <p className={styles.comment_part_title}>
                Feedback #{comment.id} - Earthquake #{comment.eq_catalog_id}
              </p>

              <p>
                <span>Shared by </span>
                <span className={styles.comment_part_username}>
                  {comment.username}
                </span>
              </p>

              <p className={styles.comment_part}>"{comment.message}"</p>
            </li>
          );
        })}
      </ul>

      <EditFeedbacks />
    </section>
  );
}

export default Overview_feedbacks;
