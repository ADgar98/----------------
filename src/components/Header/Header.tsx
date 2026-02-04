import { useNavigate } from "react-router-dom";
import { toggleFavorite } from "../../store/features/cardSlice";
import { useAppDispatch, useAppSelector } from "../../store/store";
import styles from "./Header.module.css";
export const Header = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((state) => state.posts.isFavorit);
  return (
    <header>
      <nav className={styles.headerNav}>
        <svg
          width="50"
          height="50"
          viewBox="0 0 120 120"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="120" height="120" rx="20" fill="#2c2d2d" />
          <path
            d="M40 30 L40 90 M40 60 L80 30 M40 60 L80 90"
            stroke="white"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className={styles.headerButtons}>
          {isFavorite ? (
            <button
              onClick={() => dispatch(toggleFavorite())}
              className={styles.headerBtn}
            >
              Показать все
            </button>
          ) : (
            <button
              onClick={() => dispatch(toggleFavorite())}
              className={styles.headerBtn}
            >
              Избранное
            </button>
          )}

          <button
            onClick={() => navigate("/test-work/create-product")}
            className={styles.headerBtn}
          >
            Добавить
          </button>
        </div>
      </nav>
    </header>
  );
};
