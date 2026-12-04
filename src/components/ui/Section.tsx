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
};

export function Section({
  children,
  title,
  titleLevel = 2,
  theme = "default",
  id,
  className,
  noWrapper = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(s.section, s[`section_${theme}`], className)}
    >
      {noWrapper ? (
        <>
          {title && (
            <Title level={titleLevel} variant={["line"]}>
              {title}
            </Title>
          )}
          {children}
        </>
      ) : (
        <Wrapper>
          {title && (
            <Title level={titleLevel} variant={["line"]}>
              {title}
            </Title>
          )}
          {children}
        </Wrapper>
      )}
    </section>
  );
}
