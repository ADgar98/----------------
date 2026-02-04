import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { setCurrentPosts } from "../../store/features/cardSlice";
import styles from "./AddForm.module.css";

export const AddForm = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState<File[]>([]);
  const [err, setErr] = useState<boolean>(false);
  const [inputErr, setInputErr] = useState<string>("");
  const dispatch = useAppDispatch();
  const cardPosts = useAppSelector((state) => state.posts.currentPost);

  const { register, handleSubmit, reset } = useForm<{ title: string }>();

  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [] },
    onDrop: (acceptedFiles: File[]) => {
      setImages((prev) => [...prev, ...acceptedFiles]);
    },
    maxFiles: 1,
  });

  const onSubmit = (data: { title: string }) => {
    if (!data.title.trim()) {
      console.log(data.title.length);
      setErr(true);
      setInputErr("Введите описание");
      return;
    } else if (data.title.length < 3) {
      console.log(data.title.length);
      
      setErr(true);
      setInputErr("Слишком короткое описание");
      return;
    }


    

    const generateId = () => {
      return Date.now().toString() + Math.random().toString(36).substr(2, 9);
    };

    const imageUrls = images.map((file) => URL.createObjectURL(file));

    if (imageUrls.length === 0) {
      setErr(true);
      setInputErr("Загрузите картинку");
      return;
    }
    const newItem = {
      id: generateId(),
      imageUrl: imageUrls[0],
      createdAt: new Date().toLocaleDateString("ru-RU"),
      description: data.title,
      isLiked: false,
      user: {
        id: "1",
        name: "Пользователь",
        avatarUrl: "",
      },
    };

    const updatedPosts = cardPosts ? [...cardPosts, newItem] : [newItem];
    dispatch(setCurrentPosts(updatedPosts));

    reset();
    setImages([]);
  };

  useEffect(() => {
    setTimeout(() => {
      setErr(false);
    }, 5000);
  }, [err]);

  return (
    <div className={styles.formContainer}>
      <form className={styles.formBox} onSubmit={handleSubmit(onSubmit)}>
        <input
          className={styles.formInput}
          {...register("title")}
          placeholder="Название"
        />

        <div className={styles.addImg} {...getRootProps()}>
          <input {...getInputProps()} />
          <p>Перетащите сюда изображения или кликните для выбора</p>
        </div>

        {images.length > 0 && <p>Выбрано файлов: {images.length}</p>}

        {err && <p className={styles.err}>{inputErr}</p>}

        <button className={styles.formBtn} type="submit">
          Добавить в массив
        </button>
        <button
          className={styles.formBtn}
          type="button"
          onClick={() => navigate("/test-work")}
        >
          На главную
        </button>
      </form>
    </div>
  );
};
