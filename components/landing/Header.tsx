"use client"

import Link from "next/link";

import { Menu, House, ScrollText } from "lucide-react";

import Logo from "@/components/landing/Logo";

import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

export default function Header() {

    const links = [
        {
            href: "/",
            icon: <House fill="#ffffff" className="size-5" />
        },
        {
            href: "/",
            icon: <ScrollText fill="#ffffff" className="size-5" />
        },
        {
            href: "/",
            icon: <House fill="#ffffff" className="size-5" />
        },
        {
            href: "/",
            icon: <House fill="#ffffff" className="size-5" />
        }
    ]

    return (
        <header className="fixed left-1/2 -translate-x-1/2 top-4 flex items-center justify-center mx-auto w-fit gap-4 border rounded-[18px] p-2 bg-background z-1">
            <Link
                href={"/"}
                className="flex items-center gap-2 text-xl"
            >
                <Logo />
            </Link>
            <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        {links.map((link, index) => (
                            <NavigationMenuLink
                                key={index}
                                className={`${navigationMenuTriggerStyle()}`}
                                render={<Link href={link.href}>{link.icon}</Link>}
                            />
                        ))}
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </header >
    )
}