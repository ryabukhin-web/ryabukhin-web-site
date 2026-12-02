import { Wrapper } from "@/components/ui/Wrapper";
import { Title } from "@/components/ui/Title";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { Button } from "@/components/ui/Button";
import site from "@/lib/site";
import s from "./Hero.module.sass";

export function Hero() {
  return (
    <section className={s["top-section"]} id="top">
      <div className={s["top-section__inner"]}>

        <div className={s["top-section__left"]}>
          <ImageContainer src="/images/top-section-back.png" alt="" priority className={s["top-section__image"]} />
        </div>

        <div className={s["top-section__right"]}>
          <Wrapper>
            <div className={s["top-section__body"]}>
              <Title level={1} variant={["line"]}>
                {site.hero.title}
              </Title>
              <p className={s["top-section__text"]}>{site.hero.text}</p>
              <div className={s["top-section__bottom"]}>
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
