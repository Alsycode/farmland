import { Link, useLocation } from "react-router-dom";

export default function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  return (
    <nav
      aria-label="Breadcrumb"
      className="text-sm text-emerald-700  pt-24  "
    >
      <ol className="flex items-center gap-2">
        <li>
          <Link
            to="/"
            className="hover:text-emerald-900 transition"
          >
            Home
          </Link>
        </li>

        {segments.map((seg, idx) => {
          const path = "/" + segments.slice(0, idx + 1).join("/");
          const isLast = idx === segments.length - 1;

          return (
            <li key={path} className="flex items-center gap-2">
              <span className="text-emerald-400">/</span>
              {isLast ? (
                <span className="text-emerald-900 capitalize">
                  {seg.replace("-", " ")}
                </span>
              ) : (
                <Link
                  to={path}
                  className="hover:text-emerald-900 transition capitalize"
                >
                  {seg.replace("-", " ")}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
