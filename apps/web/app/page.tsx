import Link from "next/link";

export default function Home() {
  const menu = [
    { name: "Users", href: "/users" },
    { name: "Posts", href: "/posts" },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <h1 className="mb-6 text-4xl font-bold text-gray-800">
        NestJS and Next.js Playwright Example
      </h1>
      <nav>
        <ul className="flex space-x-6">
          {menu.map((item) => (
            <li key={item.name}>
              <Link href={item.href}>
                <span className="text-blue-600 hover:underline">
                  {item.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
