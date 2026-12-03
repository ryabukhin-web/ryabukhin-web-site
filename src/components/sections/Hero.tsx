import { Wrapper } from "@/components/ui/Wrapper";
import { Title } from "@/components/ui/Title";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { Button } from "@/components/ui/Button";
import site from "@/lib/site";
import s from "./Hero.module.sass";

export function Hero() {
  return (
    <section className={s["hero"]} id="top">
      <div className={s["hero__inner"]}>

        <div className={s["hero__left"]}>
          <ImageContainer src="/images/hero-back.png" alt="" priority className={s["hero__image"]} />
        </div>

        <div className={s["hero__right"]}>
          <Wrapper>
            <div className={s["hero__body"]}>
              <Title level={1} variant={["title_line"]}>
                {site.hero.title}
              </Title>
              <p className={s["hero__text"]}>{site.hero.text}</p>
              <div className={s["hero__bottom"]}>
                <Button href={site.hero.primaryCta.href} variant="background">
                  {site.hero.primaryCta.label}
                </Button>
                <Button href={site.hero.secondaryCta.href} variant="transparent">
                  {site.hero.secondaryCta.label}
                </Button>
              </div>
            </div>
          </Wrapper>
        </div>

      </div>
    </section>
  );
}
