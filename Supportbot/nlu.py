import random
import json
import re


with open("intents.json", "r", encoding="utf-8") as file:
    intents = json.load(file)

orders = {
    "12345": "📦 Shipped – Expected delivery: Tomorrow",
    "67890": "🚚 Out for delivery – Will arrive today",
    "54321": "✅ Delivered on 10th August",
}

default_statuses = [
    "📦 Processing – Your order is being prepared.",
    "🚚 Shipped – Expected delivery: within 3–5 business days.",
    "✅ Delivered – Thank you for shopping with us!",
    "⌛ Awaiting payment confirmation.",
    "🔄 On hold – Please contact support for details."
]

def get_response(user_input):
    user_input = user_input.lower().strip()

    order_match = re.search(r"\b\d{5}\b", user_input)
    if order_match:
        order_id = order_match.group()
        if order_id in orders:
            return f"Here’s the status for your order {order_id}: {orders[order_id]}"
        else:
            return f"Here’s the status for your order {order_id}: {random.choice(default_statuses)}"

    for intent in intents["intents"]:
        for pattern in intent["patterns"]:
            if re.search(r"\b" + re.escape(pattern.lower()) + r"\b", user_input):
                return random.choice(intent["responses"])

    return "🤔 Sorry, I didn’t quite get that. Could you rephrase your question?"
