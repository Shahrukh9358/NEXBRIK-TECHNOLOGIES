import { Link, useLocation } from "react-router-dom";
import { scrollToId, selectEnquiry } from "./nav";

/**
 * Link to a section: to="/#services", "/training#courses", "/#svc-web".
 * On the same page it scrolls smoothly; on another page it navigates and
 * <ScrollManager> scrolls once the page has rendered.
 * enquiry="..." pre-selects that option in the contact form.
 */
export default function HashLink({ to, enquiry, onClick, children, ...rest }) {
  const { pathname } = useLocation();
  const [path, hash] = to.split("#");

  const handle = (e) => {
    if (enquiry) selectEnquiry(enquiry);
    if ((path || "/") === pathname && hash) {
      e.preventDefault();
      scrollToId(hash);
      window.history.replaceState(null, "", `${pathname}#${hash}`);
    }
    onClick?.(e);
  };

  return (
    <Link to={to} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
