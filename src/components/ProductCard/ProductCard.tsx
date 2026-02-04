import { useNavigate, useParams } from "react-router-dom";
import styles from "./ProductCard.module.css";
import { useAppSelector } from "../../store/store";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

export const ProductCard = () => {
  const { id } = useParams();
  const cardPosts = useAppSelector((state) => state.posts.currentPost);
  const cardData = cardPosts.find((post) => post.id === id);
  const navigate = useNavigate();

const formatDateFns = (date: string) => {
    return format(date, "dd.MM.yy", { locale: ru });
  };

  return (
    <>
      <div className={styles.productContainer}>
        <div className={styles.productBox}>
          <div className={styles.productCard}>
            <img
              className={styles.productImg}
              src={cardData?.imageUrl}
              alt=""
            />
            <div>
              <p className={styles.productDescription}>Описание</p>
              <p className={styles.productText}>{cardData?.description}</p>
              <p className={styles.productDescription}>Дата создания</p>
              <p className={styles.productText}>{cardData ? formatDateFns(cardData?.createdAt): ''}</p>
            </div>
            <button className={styles.clouseBtn} onClick={() => navigate("/")}>
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
