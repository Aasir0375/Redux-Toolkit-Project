import React, { useEffect } from "react";
import styles from "../styles/News.module.css";
import { useSelector, useDispatch } from "react-redux";
import { clearNewsList, getNews } from "../features/newsSlice";
import Card from "../components/Card";

const News = () => {
  const { newsList, loading, error } = useSelector((state) => state.news);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getNews());

    return () => {
      dispatch(clearNewsList());
    };
  }, [dispatch]);

  return (
    <div className={styles.newsWrapper}>
      <div className={styles.hero}>
        <h1>📰 Latest News</h1>

        <p>
          Stay updated with breaking news from around the world.
        </p>

        {!loading && !error && (
          <span className={styles.count}>
            {newsList.length} Articles Available
          </span>
        )}
      </div>

      {loading && (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading latest news...</p>
        </div>
      )}

      {error && (
        <div className={styles.error}>
          <h2>⚠️ Something went wrong</h2>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && newsList.length > 0 && (
        <div className={styles.cardWrapper}>
          {newsList.map((item, index) => (
            <Card key={index} {...item} />
          ))}
        </div>
      )}

      {!loading && !error && newsList.length === 0 && (
        <div className={styles.empty}>
          <h2>No News Available</h2>
          <p>Please try again later.</p>
        </div>
      )}
    </div>
  );
};

export default News;