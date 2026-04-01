import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";

function PaymentForm({ eventId, tickets, availableSeats }) {
  const stripe = useStripe();
  const elements = useElements();

  const handlePayment = async () => {
    const token = localStorage.getItem("token");

    // 🚨 Prevent overbooking
    if (tickets > availableSeats) {
      alert("Not enough seats available ❌");
      return;
    }

    try {
      // STEP 1: Create Payment Intent
      const res = await axios.post(
        "http://localhost:5000/api/bookings",
        { eventId, tickets },
        {
          headers: { Authorization: "Bearer " + token }
        }
      );

      const clientSecret = res.data.clientSecret;

      // STEP 2: Confirm card payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)
        }
      });

      if (result.error) {
        alert(result.error.message);
      } else {
        // STEP 3: Confirm booking
        await axios.post(
          "http://localhost:5000/api/bookings/confirm",
          { eventId, tickets },
          {
            headers: { Authorization: "Bearer " + token }
          }
        );

        alert("Payment + Booking Successful 🎉");
      }
    } catch (err) {
      alert("Payment failed");
    }
  };

  return (
    <div>
      <CardElement options={{ hidePostalCode: true }} />
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}

export default PaymentForm;