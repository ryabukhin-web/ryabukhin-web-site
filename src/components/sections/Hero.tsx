import { Wrapper } from '../ui/Wrapper';
//import SearchLink from './SearchLink'; // если нужен
import s from './Hero.module.sass';

export function Hero() {
  return (
    <section className={s.top-section} id="top">
        <div className={s.top-section__inner}>
            <div className={s.top-section__left}>
                <div className={s.top-section__image-container}>
                  <div className={s.image-container} style={{ backgroundImage: 'url(/images/top-section-back.png)' }}>
                    <img className={s.image-container__image} src="/images/top-section-back.png" alt="#" />
                </div>
            </div>
            <div className={s.top-section__right}>
                <Wrapper>
                    <div className={s.top-section__right-inner}>
                        <div className={s.top-section__body}>
                            <div className={s.top-section__title}>
                                <h1 className={[s.title, s.title_line]}>Привет, это сайт веб-разработчика</h1>
                            </div>
                            <div className={s.top-section__text}>
                                <p>Я веб-разработчик, движимый страстью к созданию потрясающих проектов. Давайте объединим наши видения, чтобы создать веб-сайт, который превзойдет все ожидания)</p>
                            </div>
                            <div className={s.top-section__bottom}>
                                <div className={s.top-section__button}>
                                    <a className={[s.button, s.button_background]} href="/about/">
                                        <span className={s.button__text}>Узнать больше</span>
                                    </a>
                                </div>
                                <div className={s.top-section__button}>
                                    <a className={[s.button, s.button_transparent]} href="/portfolio/">
                                        <span className={s.button__text}>Мои работы</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </Wrapper>
            </div>
        </div>
    </section>
  );
}
