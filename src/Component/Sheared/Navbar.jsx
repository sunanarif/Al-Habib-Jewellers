'use client'
import { useState } from "react";
import { Button, Dropdown, Label } from "@heroui/react";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { authClient } from "@/lib/auth-client";
import { Avatar } from "@heroui/react";
import { redirect } from "next/navigation";
import { MapPin } from "@gravity-ui/icons";


const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['italic'],
  variable: '--font-playfair',
});

export default function Navbar() {



  const { data: session } = authClient.useSession()

  console.log(session)
  const user = session?.user

  console.log(user)

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLink = <>

    <Link href={'/'}>Home</Link>
    <Link href={'/all-product'}>All Product</Link>

  </>

  const loginLink = <>

    <Link href={'/auth/sing-up'}>Sing Up</Link>
    <Link href={'/auth/sing-in'}>Sing In</Link>

  </>

  const singOut = async () => {
    await authClient.signOut();
    redirect('/')
  }

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg ">
      <header className="flex h-16 items-center justify-between  bg-[#BBB8BB]">
        <div className="flex items-center gap-4 mx-6">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
          <ul className="hidden items-center gap-4 md:flex text-[#5a0f0f] font-semibold text-[1rem]">
            {navLink}
          </ul>
        </div>
        <Link href={"/"} className={`${playfair.className} italic text-xl text-[#5a0f0f] font-bold`}>Al Habib Jewellers</Link>
        <ul className="hidden items-center gap-4 md:flex text-[#5a0f0f] font-semibold mx-6">
          <MapPin />
          {
            user ? <div className="flex items-center gap-4">
              <Dropdown>
                <Button isIconOnly variant="ghost" aria-label="User menu" className="rounded-full">
                  <Avatar>
                    <Avatar.Image alt={user?.name} src={user?.image} />
                    <Avatar.Fallback>{user?.name?.charAt(0)}</Avatar.Fallback>
                  </Avatar>
                </Button>

                <Dropdown.Popover>
                  <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
                    <Dropdown.Item id="profile" textValue="Profile">
                      <Label>Profile</Label>
                    </Dropdown.Item>
                    <Dropdown.Item id="logout" textValue="Logout" variant="danger" onClick={singOut}>
                      <Label>Logout</Label>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>

              
            </div> :
              loginLink
          }
        </ul>
      </header>
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">
            <li>
              <Link href="#" className="block py-2">
                Features
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2">
                Pricing
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}