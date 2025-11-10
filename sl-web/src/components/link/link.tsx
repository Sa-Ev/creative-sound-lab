// Src/components/Link/Link.tsx

import React from "react";
// Импорт из нового файла
import {AppRoute} from "src/components/constant/constant";

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: AppRoute;
  children: React.ReactNode;
}

export const Link: React.FC<LinkProps> = ({to, children, ...rest}) => {
  return (
    <a
      href={to}
      {...rest}
    >
      {children}
    </a>
  );
};
