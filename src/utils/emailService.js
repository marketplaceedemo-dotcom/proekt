// Email server manzili — server ishga tushganda shu port
const SERVER_URL = "http://localhost:3001";

export async function sendRegisterEmail(user) {
  try {
    await fetch(`${SERVER_URL}/api/email/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: user.displayName, email: user.email }),
    });
  } catch(e) {
    console.warn("Email server ulanmagan:", e.message);
  }
}

export async function sendOrderEmail(order, user) {
  try {
    await fetch(`${SERVER_URL}/api/email/order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order, user }),
    });
  } catch(e) {
    console.warn("Email server ulanmagan:", e.message);
  }
}
