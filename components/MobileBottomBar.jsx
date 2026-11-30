"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaIdBadge, FaBoxes, FaMailBulk, FaPhoneAlt } from "react-icons/fa";
import { contact } from "@/data/content";
import { categoryList, catalogue } from "@/data/products";

const itemCls =
  "flex h-16 flex-col items-center justify-end gap-1 pb-2 text-[12px] max-[360px]:text-[11px] font-medium leading-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand";

function Item({ href, label, Icon, active }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${itemCls} ${active ? "text-brand" : "text-black"}`}
    >
      <Icon size={22} aria-hidden="true" />
      <span className="whitespace-nowrap">{label}</span>
    </Link>
  );
}

// Bottom menu bar, phones only (below the md breakpoint).
export default function MobileBottomBar() {
  const pathname = usePathname();

  // Category and product pages live at /<slug>, so they count as "Products" too.
  const productsActive =
    pathname === "/products" ||
    [...categoryList, ...catalogue].some((entry) => pathname === `/${entry.slug}`);

  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-40 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(15,37,87,0.14)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        <li>
          <Item href="/" label="Home" Icon={FaHome} active={pathname === "/"} />
        </li>
        <li>
          <Item href="/about" label="About Us" Icon={FaIdBadge} active={pathname === "/about"} />
        </li>
        <li>
          <Link
            href="/products"
            aria-current={productsActive ? "page" : undefined}
            className={`${itemCls} relative ${productsActive ? "text-brand" : "text-black"}`}
          >
            <span className="absolute -top-5 grid h-14 w-14 place-items-center rounded-full bg-[#ffcc00] text-black shadow-[0_4px_12px_rgba(15,37,87,0.22)]">
              <FaBoxes size={24} aria-hidden="true" />
            </span>
            <span className="text-[13px] max-[360px]:text-[11px]">Products</span>
          </Link>
        </li>
        <li>
          <Item href="/contact" label="Contact Us" Icon={FaMailBulk} active={pathname === "/contact"} />
        </li>
        <li>
          <a href={`tel:${contact.phoneHref}`} className={`${itemCls} text-black`}>
            <FaPhoneAlt size={20} aria-hidden="true" />
            <span className="whitespace-nowrap">Call Now</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}