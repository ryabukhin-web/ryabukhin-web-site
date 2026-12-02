import { Logo } from './Logo';
import { Nav } from './Nav';
import { Wrapper } from '../ui/Wrapper';
//import SearchLink from './SearchLink'; // если нужен
import s from './Header.module.sass';

export function Header({ variant = 'dark' }: HeaderProps) {
  return (
    <header className={s.header}>
      <div className={s.header__inner}>
        <Wrapper>
          <div className={s.header__top}>
            <div className={s.header__logo}>
              <Logo />
            </div>

            <div className={s.header__menu}>
              <Nav />
            </div>

            <div className={s.header__right}>
              <div className={s.header__search}>
                {/* <SearchLink /> */}
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </header>
  );
}
