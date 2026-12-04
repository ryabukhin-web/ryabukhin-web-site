import type { ReactNode } from "react";
import clsx from "clsx";
import s from "./Grid.module.sass";

type GridColumns = 1 | 2 | 3 | 4;
type GridGap = "sm" | "md" | "lg";

type GridProps = {
  children: ReactNode;
  columns?: GridColumns;
  gap?: GridGap;
  columnsMd?: GridColumns;
  className?: string;
  as?: "div" | "ul";
};

export function Grid({
  children,
  columns = 3,
  gap = "md",
  columnsMd,
  className,
  as: Tag = "div",
}: GridProps) {
  const md = columnsMd ?? ((columns > 1 ? columns - 1 : 1) as GridColumns);

  return (
    <Tag
      className={clsx(
        s.grid,
        s[`grid_cols_${columns}`],
        s[`grid_cols-md_${md}`],
        s[`grid_gap_${gap}`],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
