import { Link } from "react-router-dom";

export default function Button({ to, href, external, variant = "primary", full, children, ...rest }) {
  const cls = `btn btn-${variant}${full ? " btn-full" : ""}`;

  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;

  if (href) {
    const ext = external ? { target: "_blank", rel: "noreferrer" } : {};
    return <a href={href} className={cls} {...ext} {...rest}>{children}</a>;
  }

  return <button className={cls} {...rest}>{children}</button>;
}