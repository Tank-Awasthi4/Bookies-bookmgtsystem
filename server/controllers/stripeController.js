const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const borrowingService = require("../services/borrowingService");
const bookRepository = require("../repositories/bookRepository");

class StripeController {
  async createCheckoutSession(req, res) {
    try {
      const { bookId, borrowFee } = req.body;
      const userId = req.user.id;
      if (!bookId || !borrowFee || isNaN(borrowFee)) {
        return res.status(400).json({ error: "Invalid or missing data" });
      }

      const book = await bookRepository.findById(bookId);
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }
      const title = book.title;

      const YOUR_DOMAIN = process.env.CLIENT_URL
        ? process.env.CLIENT_URL.replace(/\/$/, "")
        : "http://localhost:5173";

      let currency = process.env.STRIPE_CURRENCY || "NPR";
      currency = currency.toUpperCase();
      if (currency === "NEPALIRUPEES") {
        currency = "NPR";
      }

      const successUrl = `${YOUR_DOMAIN}/stripe-success?session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = `${YOUR_DOMAIN}/stripe-cancel`;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        line_items: [
          {
            price_data: {
              currency,
              product_data: { name: title },
              unit_amount: Math.round(borrowFee * 100),
            },
            quantity: 1,
          },
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: { userId, bookId },
      });

      res.json({ url: session.url });
    } catch (error) {
      console.error("Stripe createCheckoutSession error:", error);
      res.status(500).json({ error: "Failed to create checkout session" });
    }
  }

  async webhookHandler(req, res) {
    const sig = req.headers["stripe-signature"];
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.rawBody,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const { userId, bookId } = session.metadata;
      const borrowFee = session.amount_total / 100;

      try {
        await borrowingService.createBorrowingFromPayment(
          userId,
          bookId,
          borrowFee,
          session.id
        );
      } catch (error) {
        console.error("Error creating borrowing record:", error);
        return res.status(500).send("Internal Server Error");
      }
    }

    res.json({ received: true });
  }
}

module.exports = new StripeController();
