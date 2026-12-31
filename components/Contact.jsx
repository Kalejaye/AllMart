import Button from "./button";

const Contact = () => {
  return (
    <main className="flex-1 bg-orange-50 px-4 py-12 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <section>
          <p className="font-semibold uppercase text-orange-700">
            We are here to help
          </p>
          <h1 className="mt-3 text-4xl font-bold text-orange-950">
            Contact AllMart
          </h1>
          <p className="mt-4 text-stone-600">
            Have a question about an order, a product, or your shopping
            experience? Send us a message and our team will be glad to help.
          </p>

          <div className="mt-8 rounded-xl bg-white p-6">
            <h2 className="font-semibold text-stone-900">
              What can we help with?
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-600 marker:text-orange-600">
              <li>Order and delivery questions</li>
              <li>Help choosing a product</li>
              <li>Feedback about your AllMart experience</li>
            </ul>
          </div>

          <div className="mt-6 rounded-xl border border-orange-200 bg-orange-100 p-6">
            <h2 className="text-lg font-semibold text-orange-950">
              Helpful details to include
            </h2>
            <p className="mt-2 text-stone-700">
              A few details can help us understand your question:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700 marker:text-orange-700">
              <li>Your order number for order questions</li>
              <li>The product name for product questions</li>
              <li>What happened and how we can help</li>
            </ul>
          </div>
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold text-stone-900">
            Send us a message
          </h2>
          <p className="mt-2 text-stone-600">
            Fill out the form and tell us how we can help.
          </p>

          <form className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="font-medium text-stone-700">
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Name"
                  className="mt-1 w-full rounded-lg border border-stone-300 p-3"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="font-medium text-stone-700">
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border border-stone-300 p-3"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="font-medium text-stone-700">
                What is this about?
              </label>
              <select
                id="contact-topic"
                name="topic"
                required
                defaultValue=""
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white p-3"
              >
                <option value="" disabled>
                  Choose a topic
                </option>
                <option value="order">Order or delivery</option>
                <option value="product">Product question</option>
                <option value="feedback">Feedback</option>
                <option value="other">Something else</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="font-medium text-stone-700">
                Your message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Tell us a little more..."
                className="mt-1 w-full rounded-lg border border-stone-300 p-3"
              />
            </div>

            <Button
              type="submit"
              disabled
              className="rounded-full bg-orange-800 px-6 py-3 font-semibold text-white opacity-60"
            >
              Send
            </Button>
           
          </form>
        </section>
      </div>
    </main>
  );
};

export default Contact;
