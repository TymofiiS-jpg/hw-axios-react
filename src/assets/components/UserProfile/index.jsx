import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import styles from "./styles.module.css";
function UserProfile() {
  const [user, setUser] = useState(null); // данные пользователя
  const [loading, setLoading] = useState(true); // состояние загрузки

  // Асинхронная функция для загрузки данных
  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://randomuser.me/api");
      setUser(response.data.results[0]);
    } catch (error) {
      console.error("Ошибка загрузки:", error);
    } finally {
      setLoading(false);
    }
  };

  // useEffect — вызов при первом рендере
  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return <p className={styles.loading}>Loading...</p>;
  }

  return (
    <div className={styles.card}>
      <img
        src={user.picture.large}
        alt={`${user.name.first} ${user.name.last}`}
        className={styles.avatar}
      />
      <h2>
        {user.name.first} {user.name.last}
      </h2>
      <p>Email: {user.email}</p>
      <p>Location: {user.location.country}</p>

      <button className={styles.button} onClick={fetchUser}>
        Загрузить другого пользователя
      </button>
    </div>
  );
}

export default UserProfile;
