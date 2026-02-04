import { useEffect } from "react";
import { Card } from "../Card/Card";
import styles from "./Main.module.css";
import { Header } from "../Header/Header";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { setCurrentPosts } from "../../store/features/cardSlice";
import { useNavigate } from "react-router-dom";

export const Main = () => {
  const cardPosts = useAppSelector((state) => state.posts.currentPost);
  const isFavorite = useAppSelector((state) => state.posts.isFavorit);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (cardPosts.length === 0) {
      fetch("https://wedev-api.sky.pro/api/v1/prod/instapro")
        .then((res) => res.json())
        .then((data) => {
          dispatch(setCurrentPosts(data.posts));
        })
        .catch((error) => console.error("Error:", error));
    }
  }, []);

  if (cardPosts.length > 0) {
    return (
      <>
        <div className={styles.content}>
          <Header />
          <h1>Карточки со случайными картинками</h1>
          {!isFavorite ? (
            <div className={styles.container}>
              {Array.isArray(cardPosts) &&
                cardPosts?.map((post) => {
                  return (
                    <Card
                      onClick={() => navigate(`/test-work/products/${post.id}`)}
                      key={post.id}
                      card_img={post.imageUrl}
                      cardDescription={post.description}
                      idCard={post.id}
                      isLiked={post.isLiked}
                    />
                  );
                })}
            </div>
          ) : (
            <div className={styles.container}>
              {Array.isArray(cardPosts) &&
                cardPosts
                  ?.filter((post) => post.isLiked)
                  .map((post) => {
                    return (
                      <>
                        <Card
                          onClick={() => navigate(`/test-work/products/${post.id}`)}
                          key={post.id}
                          card_img={post.imageUrl}
                          cardDescription={post.description}
                          idCard={post.id}
                          isLiked={post.isLiked}
                        />
                      </>
                    );
                  })}
            </div>
          )}
        </div>
      </>
    );
  }
};
