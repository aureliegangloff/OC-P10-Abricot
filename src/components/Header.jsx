import Link from "next/link";
import Image from "next/image";

function Header() {
  return (
    <header className="flex items-center justify-between p-8 w-full max-w-7xl">
      <h1>
        <Image
          className="h-[19px] w-[147px]"
          src="/logo-orange.svg"
          alt="Abricot logo"
          width={147}
          height={19}
        />
      </h1>
      <nav>
        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="hover:underline">
              Tableau de bord
            </Link>
          </li>
          <li>
            <Link href="/projets" className="hover:underline">
              Projets
            </Link>
          </li>
        </ul>
      </nav>
      <Link
        href="/login"
        className="ml-4 px-4 py-2 bg-orange-500 rounded hover:bg-orange-600"
      >
        AD
      </Link>
    </header>
  );
}

export default Header;
