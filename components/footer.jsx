import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-orange-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-3xl font-bold">AllMart</h2>
            <p className="mt-4 text-orange-100">
              Good finds for the everyday. Shop essentials for your home, style,
              and everything in between.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Explore</h3>
            <div className="mt-4 flex flex-col gap-3 text-orange-100">
              <Link href="/">Home</Link>
              <Link href="/store">Shop AllMart</Link>
              <Link href="/contact">Contact us</Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Find your kind of good</h3>
            <ul className="mt-4 flex flex-col gap-3 text-orange-100 cursor-pointer     ">
              <li>Electronics</li>
              <li>Fashion</li>
              <li>Home & office </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Need a hand?</h3>
            <p className="mt-4 text-orange-100">
              Have a question about an order or product? We’re happy to help.
            </p>
            <Link
              className="mt-3 inline-block font-semibold text-orange-200 underline underline-offset-4 hover:text-white"
              href="/contact"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <p className="mt-10 border-t border-orange-800 pt-6 text-sm text-orange-200">
          © 2026 AllMart. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
