import { useState } from "react";
import styles from "./Card.module.css";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { setCurrentPosts } from "../../store/features/cardSlice";
interface CardProps {
  card_img: string;
  cardDescription: string;
  idCard: string;
  isLiked: boolean;
  onClick: React.MouseEventHandler<HTMLDivElement>;
}
interface PostType {
  id: string;
  imageUrl: string;
  createdAt: string;
  description: string;
  isLiked: boolean;
  user: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
}

export const Card = ({
  card_img,
  cardDescription,
  idCard,
  isLiked,
  onClick,
}: CardProps) => {
  const [isLike, setIsLike] = useState(false);
  const dispatch = useAppDispatch();
  const cardPosts = useAppSelector((state) => state.posts.currentPost);

  const toggleLike = (postId: string, currentPosts: PostType[]) => {
    const newPosts = currentPosts.map((post) =>
      post.id === postId ? { ...post, isLiked: !post.isLiked } : post,
    );
    dispatch(setCurrentPosts(newPosts));
  };

  const handleDeleteCard = (cardId: string, currentPosts: PostType[]) => {
    const newCards = currentPosts.filter((card) => card.id !== cardId);
    dispatch(setCurrentPosts(newCards));
  };

  const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <div onClick={onClick} className={styles.cardBox}>
      <img className={styles.cardImg} src={card_img} alt="" />
      <div className={styles.cardOptions}>
        <h2 className={styles.cardName}>{truncateText(cardDescription, 20)}</h2>
        <div className={styles.cardBtns}>
          <div
            className={styles.wastebasket}
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteCard(idCard, cardPosts);
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="rgba(71, 74, 81, 0.3)"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.5 5H4.16667H17.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.66667 5V3.33333C6.66667 2.8731 6.83977 2.432 7.14722 2.12456C7.45466 1.81712 7.89565 1.644 8.35592 1.644H11.6441C12.1044 1.644 12.5453 1.81712 12.8528 2.12456C13.1602 2.432 13.3333 2.8731 13.3333 3.33333V5M15.8333 5V16.6667C15.8333 17.1269 15.6602 17.568 15.3528 17.8754C15.0453 18.1829 14.6044 18.356 14.1441 18.356H5.85592C5.39565 18.356 4.95466 18.1829 4.64722 17.8754C4.33977 17.568 4.16667 17.1269 4.16667 16.6667V5H15.8333Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div
            onClick={(e) => {
              e.stopPropagation();
              setIsLike(!isLike);
              toggleLike(idCard, cardPosts);
            }}
          >
            <div className={isLike || isLiked ? styles.liked : styles.disliked}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill={isLike || isLiked ? "rgba(71, 74, 81, 0.3)" : "none"}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
                  stroke="rgba(71, 74, 81, 0.3)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
