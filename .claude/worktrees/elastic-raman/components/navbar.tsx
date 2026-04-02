import Container from "./ui/container";
import Logo from "./Logo";
import NavbarActions from "./navbar-actions";
import NavbarSearch from "./navbar-search";
import MobileSidebar from "@/app/(admin)/_components/mobile-sidebar";
import NavItem from "./nav-item";
import { getSession } from "@/lib/auth-server";
import Link from "next/link";
import { Button } from "./ui/button";
import UserMenu from "./user-menu";

const NavBar = async () => {
  const session = await getSession();
  const user = session?.user ?? null;

  return (
    <div className="border-b">
      <Container>
        <div className="px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <MobileSidebar>
            <NavbarSearch />
            <NavItem isAdmin={user?.role === "admin"} />
          </MobileSidebar>
          <div className="flex items-center max-md:hidden">
            <Logo />
            <NavItem isAdmin={user?.role === "admin"} />
          </div>
          <div className="max-md:hidden">
            <NavbarSearch />
          </div>
          <div className="flex items-center">
            <NavbarActions />
            {user ? (
              <UserMenu userName={user.name} />
            ) : (
              <div className="flex items-center gap-2 ml-2">
                <Button className="rounded-sm" asChild>
                  <Link href="/sign-up">Sign Up</Link>
                </Button>
                <Button className="rounded-sm" asChild>
                  <Link href="/sign-in">Sign In</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default NavBar;
