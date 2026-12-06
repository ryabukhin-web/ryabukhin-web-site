import type { ReactNode } from "react";
import clsx from "clsx";
import { Wrapper } from "./Wrapper";
import { Title } from "./Title";
import s from "./Section.module.sass";

type SectionTheme = "default" | "muted" | "dark";

type SectionProps = {
  children: ReactNode;
  title?: string;
  titleLevel?: 2 | 3;
  theme?: SectionTheme;
  id?: string;
  className?: string;
  noWrapper?: boolean;
  action?: ReactNode;
};

export function Section({
  children,
  title,
  titleLevel = 2,
  theme = "default",
  id,
  className,
  noWrapper = false,
  action,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(s.section, s[`section_${theme}`], className)}
    >
      {noWrapper ? (
        <>
          {(title || action) && (
            <div className={s.section__header}>
              {title && (
                <Title level={titleLevel} variant={["line"]}>
                  {title}
                </Title>
              )}
              {action}
            </div>
          )}
          {children}
        </>
      ) : (
        <Wrapper>
          {(title || action) && (
            <div className={s.section__header}>
              {title && (
                <Title level={titleLevel} variant={["line"]}>
                  {title}
                </Title>
              )}
              {action}
            </div>
          )}
          {children}
        </Wrapper>
      )}
    </section>
  );
}
