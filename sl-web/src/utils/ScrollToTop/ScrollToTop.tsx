import {useEffect, useLayoutEffect, useState} from "react";
import {useLocation} from "react-router-dom";
import styles from "src/utils/ScrollToTop/scrollauto.module.scss";

export function ScrollToTop() {
  const {pathname} = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  // Прокрутка при переходе по маршрутам
  useLayoutEffect(() => {
    window.scrollTo({top: 0, left: 0, behavior: "smooth"});
  }, [pathname]);

  // Отслеживание прокрутки. Если скролл>0,99 высоты окна, кнопка Visible
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const vh = window.innerHeight;
      const VISIBLE_HEIGHT = 1.5; /// высота окна множенная на этот коэф - порог видимости кнопки
      setIsVisible(scrollY > VISIBLE_HEIGHT * vh);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: "smooth"});
  };

  return (
    <div
      className={`${styles.stt} ${styles.stt__block_black} ${isVisible ? styles.stt__active : "" }`}
      onClick={scrollToTop}
    />
  );
};

