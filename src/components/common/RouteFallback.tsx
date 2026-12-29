import { useLocation } from "react-router";
import { ADMIN_LOGIN_PATH } from "../../config/adminPaths";
import { AdminPageSkeleton, PageSkeleton } from "./Skeleton";

// Shown while a page's code downloads: a skeleton that fits the kind of page
export default function RouteFallback() {
  const { pathname } = useLocation();

  if (pathname.startsWith(ADMIN_LOGIN_PATH)) {
    return (
      <div className="sk-auth sk-fade">
        <div className="sk sk-auth-card" />
      </div>
    );
  }
  if (pathname.startsWith("/admin")) return <AdminPageSkeleton />;
  return <PageSkeleton />;
}