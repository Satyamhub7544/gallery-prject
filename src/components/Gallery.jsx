import styles from "./Gallery.module.css";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

function Gallery() {
  /* eslint-disable */
  const [user, setUser] = useState([]);
  const [page, setPages] = useState(1);

  async function getImages() {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=15`,
    );
    setUser(response.data);
  }

  useEffect(
    function () {
      getImages();
    },
    [page],
  );

  // pagination

  function prev() {
    if (page > 1) {
      setPages(page - 1);
      setUser([]);
    }
  }

  function next() {
    setPages(page + 1);
    setUser([]);
  }

  let error = " Weat Image is loading ... ";

  if (user.length > 0) {
    error = user.map(function (elem, idx) {
      return (
        <a key={idx} href={elem.url} target="_blank">
          <div className={styles.imgBox}>
            <img src={elem.download_url} alt="img"></img>
            <div className={styles.profile}>
              <div className={styles.pro}></div>
              <p>{elem.author}</p>
            </div>
          </div>
        </a>
      );
    });
  }

  return (
    <>
      <div className={styles.Gallery}>
        <div className={styles.allImg}>{error}</div>
      </div>

      <div className={styles.pageBox}>
        <button className={styles.prev} onClick={prev}>
          Prev
        </button>
        <button className={styles.next} onClick={next}>
          Next
        </button>

        <p>Page {page}</p>
      </div>
    </>
  );
}
export default Gallery;
