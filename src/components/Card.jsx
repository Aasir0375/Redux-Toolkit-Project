import React from "react";
import styles from "../styles/Card.module.css";

const Card = ({ title, url, urlToImage, content }) => {
  return (
    <div className={styles.card}>
      <img
        src={
          urlToImage ||
          "https://via.placeholder.com/600x400?text=No+Image"
        }
        alt={title}
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/600x400?text=No+Image";
        }}
      />

      <div className={styles.cardDetail}>
        <span className={styles.badge}>Latest News</span>

        <h3>{title}</h3>

        <p>{content || "No description available."}</p>

        <div className={styles.a}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Read Article →
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;