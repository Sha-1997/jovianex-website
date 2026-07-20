import Link from "next/link";
import React from "react";

interface FooterItem {
  name: string;
  path: string;
}

interface FooterColumnProps {
  title: string;
  items: FooterItem[];
  borderColor: string;
  onNavigate?: (e: React.MouseEvent<HTMLAnchorElement>, path: string) => void;
}

export default function FooterColumn({
  title,
  items,
  borderColor,
  onNavigate,
}: FooterColumnProps) {
  return (
    <div>
      <h3
        className={` 
        text-navy-800
        dark:text-navy-200
        hover:text-brand-blue
          text-sm
          font-semibold
          uppercase
          tracking-widest
          mb-8
          border-l-2
          ${borderColor}
          pl-4
        `}
      >
        {title}
      </h3>

      <ul className="space-y-4 text-sm">
        {items.map((item) => (
          <li key={item.name}>
            <Link
              href={item.path}
              scroll={true}
              onClick={(e) => {
                onNavigate?.(e, item.path);

                // Reset scroll for normal pages
                if (!item.path.includes("#")) {
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }
              }}
              className="
            text-slate-400
            hover:text-navy-800
            transition-colors
            "
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
