import Link from "next/link"

const reviews = [
  {
    name: "Amina O.",
    product: "Home & kitchen",
    review:
      "Found exactly what I needed for my kitchen, and it arrived sooner than expected. I’ll definitely be back.",
  },
  {
    name: "Daniel K.",
    product: "Electronics",
    review:
      "The whole experience was easy from browsing to delivery. Great value and everything was just as described.",
  },
  {
    name: "Chika N.",
    product: "Fashion",
    review:
      "Such a lovely find! The quality was even better than I expected, and checkout was quick and simple.",
  },
]

const Hero = () => {
  return (
    <main className="flex flex-1 flex-col">
      <section className="flex flex-1 items-center justify-center p-4 sm:p-8">
        <div className="flex min-h-[75vh] w-full max-w-7xl flex-col justify-center rounded-2xl bg-orange-950 p-8 text-white shadow-xl sm:p-16">
          <p className="mb-4 text-sm font-semibold uppercase text-orange-200">
            Good finds for the everyday
          </p>
          <h1 className="text-5xl font-bold leading-tight sm:text-6xl">
            Welcome to AllMart
          </h1>
          <p className="mt-6 text-xl text-orange-100 sm:text-2xl">
            Your one-stop shop for all your daily needs.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/store" className="rounded-full bg-black px-6 py-3 text-center font-semibold text-white hover:bg-orange-600">
              Shop Now
            </Link>
            <Link href="/contact" className="rounded-full bg-black px-6 py-3 text-center font-semibold text-white hover:bg-orange-600">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-orange-50 px-4 py-16 sm:px-8 sm:py-20" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
          
            <h2 id="reviews-heading" className="text-3xl font-bold text-orange-950 sm:text-4xl">
              Good things, said by our shoppers
            </h2>
            <p className="mt-4 text-lg text-stone-600">
         Reviews from our satisfied customers who found home at AllMart.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="flex h-full flex-col rounded-2xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="mb-5 flex gap-1 text-lg text-orange-600" aria-label="5 out of 5 stars">
                  <span aria-hidden="true">★★★★★</span>
                </div>
                <blockquote className="flex-1 text-base leading-7 text-stone-700">
                  “{review.review}”
                </blockquote>
                <div className="mt-6 border-t border-orange-100 pt-5">
                  <p className="font-semibold text-stone-900">{review.name}</p>
                  <p className="mt-1 text-sm text-stone-500">{review.product} shopper</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Hero