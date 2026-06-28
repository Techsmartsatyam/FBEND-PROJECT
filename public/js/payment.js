console.log("PAYMENT JS LOADED");
window.onload = function () {

    const btn = document.getElementById("payBtn");

    if (!btn) {
        console.log("Button not found");
        return;
    }

    btn.addEventListener("click", async function () {

        console.log("Button clicked");

        const checkIn = document.getElementById("checkIn").value;
        const checkOut = document.getElementById("checkOut").value;

        const res = await fetch(`/bookings/${listingId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ checkIn, checkOut })
        });

        const data = await res.json();

        const options = {
            key: data.key,
            amount: data.amount,
            currency: "INR",
            order_id: data.orderId,

            handler: async function (response) {

                await fetch("/bookings/success", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(response)
                });

                alert("Payment Successful!");
            }
        };

        const rzp = new Razorpay(options);
        rzp.open();
    });
};