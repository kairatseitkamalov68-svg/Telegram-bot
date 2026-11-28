"""Telegram bot for submitting paid ad placements to a channel.

Uses only the Python standard library. Payment is checked manually by an admin.
"""

from __future__ import annotations

import json
import os
import sqlite3
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "ads.sqlite3"
MAX_AD_LENGTH = 500
PRICE = "1 сом"


def load_dotenv() -> None:
    path = BASE_DIR / ".env"
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip("\"'"))


load_dotenv()
BOT_TOKEN = os.getenv("BOT_TOKEN", "").strip()
ADMIN_ID = os.getenv("ADMIN_ID", "").strip()
CHANNEL_ID = os.getenv("CHANNEL_ID", "").strip()
PAYMENT_DETAILS = os.getenv("PAYMENT_DETAILS", "").strip()
ADMIN_CONTACT = os.getenv("ADMIN_CONTACT", "").strip()


def db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with db() as conn:
        conn.execute("""CREATE TABLE IF NOT EXISTS users (
            user_id INTEGER PRIMARY KEY,
            state TEXT NOT NULL DEFAULT ''
        )""")
        conn.execute("""CREATE TABLE IF NOT EXISTS orders (
            order_id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            username TEXT NOT NULL DEFAULT '',
            ad_text TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'pending',
            created_at TEXT NOT NULL
        )""")


def api(method: str, payload: dict[str, Any] | None = None) -> Any:
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/{method}"
    data = None if payload is None else json.dumps(payload, ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=40) as response:
            result = json.loads(response.read().decode("utf-8"))
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        print(f"Telegram API error ({method}): {exc}")
        return None
    if not result.get("ok"):
        print(f"Telegram API returned an error ({method}): {result}")
        return None
    return result.get("result")


def send(chat_id: int | str, text: str, keyboard: dict[str, Any] | None = None) -> None:
    payload: dict[str, Any] = {"chat_id": chat_id, "text": text}
    if keyboard:
        payload["reply_markup"] = keyboard
    api("sendMessage", payload)


def home_keyboard() -> dict[str, Any]:
    return {"inline_keyboard": [[{"text": f"Купить рекламу — {PRICE}", "callback_data": "buy"}]]}


def set_state(user_id: int, state: str) -> None:
    with db() as conn:
        conn.execute("INSERT INTO users(user_id, state) VALUES(?, ?) "
                     "ON CONFLICT(user_id) DO UPDATE SET state=excluded.state", (user_id, state))


def get_state(user_id: int) -> str:
    with db() as conn:
        row = conn.execute("SELECT state FROM users WHERE user_id=?", (user_id,)).fetchone()
    return row["state"] if row else ""


def create_order(user_id: int, username: str, ad_text: str) -> int:
    created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with db() as conn:
        cur = conn.execute(
            "INSERT INTO orders(user_id, username, ad_text, created_at) VALUES(?, ?, ?, ?)",
            (user_id, username, ad_text, created_at),
        )
        return int(cur.lastrowid)


def handle_buy(chat_id: int, user_id: int) -> None:
    set_state(user_id, "waiting_ad")
    payment = PAYMENT_DETAILS or "Напишите администратору, чтобы узнать, как оплатить."
    contact = f"\nАдминистратор: {ADMIN_CONTACT}" if ADMIN_CONTACT else ""
    send(chat_id,
         f"Размещение стоит {PRICE}.\n{payment}{contact}\n\n"
         f"После оплаты отправьте сюда текст объявления одним сообщением. "
         f"Максимум {MAX_AD_LENGTH} символов. Публикация — после проверки оплаты администратором.")


def handle_ad(message: dict[str, Any]) -> None:
    sender = message["from"]
    user_id = sender["id"]
    chat_id = message["chat"]["id"]
    text = message.get("text", "").strip()
    if text == "/cancel":
        set_state(user_id, "")
        send(chat_id, "Оформление отменено.", home_keyboard())
        return
    if not text:
        send(chat_id, "Отправьте текст объявления сообщением. Фото и файлы пока не поддерживаются.")
        return
    if len(text) > MAX_AD_LENGTH:
        send(chat_id, f"Текст длиннее лимита. Сократите объявление до {MAX_AD_LENGTH} символов.")
        return

    username = sender.get("username", "")
    order_id = create_order(user_id, username, text)
    set_state(user_id, "")
    contact = f"@{username}" if username else f"ID {user_id}"
    send(chat_id, f"Заявка №{order_id} принята. Цена: {PRICE}. "
                   "Администратор проверит оплату и затем разместит объявление.", home_keyboard())
    if ADMIN_ID:
        admin_text = (f"Заявка №{order_id} · {PRICE}\nЗаказчик: {contact} (ID {user_id})\n\n{text}\n\n"
                      "Проверьте оплату, затем выберите действие:")
        keyboard = {"inline_keyboard": [[
            {"text": "Оплата проверена · опубликовать", "callback_data": f"publish:{order_id}"},
            {"text": "Отклонить", "callback_data": f"reject:{order_id}"},
        ]]}
        send(ADMIN_ID, admin_text, keyboard)


def handle_callback(callback: dict[str, Any]) -> None:
    data = callback.get("data", "")
    user_id = callback.get("from", {}).get("id")
    chat_id = callback.get("message", {}).get("chat", {}).get("id")
    message_id = callback.get("message", {}).get("message_id")
    api("answerCallbackQuery", {"callback_query_id": callback["id"]})
    if data == "buy":
        if chat_id is not None and user_id is not None:
            handle_buy(chat_id, user_id)
        return
    if not data.startswith(("publish:", "reject:")):
        return
    if not ADMIN_ID or str(user_id) != ADMIN_ID:
        if chat_id is not None:
            send(chat_id, "Это действие доступно только администратору.")
        return

    action, raw_id = data.split(":", 1)
    try:
        order_id = int(raw_id)
    except ValueError:
        return
    with db() as conn:
        order = conn.execute("SELECT * FROM orders WHERE order_id=?", (order_id,)).fetchone()
        if not order or order["status"] != "pending":
            if chat_id is not None:
                send(chat_id, "Заявка уже обработана или не найдена.")
            return
        if action == "publish":
            if not CHANNEL_ID:
                if chat_id is not None:
                    send(chat_id, "Не задан CHANNEL_ID. Добавьте канал в .env и перезапустите бота.")
                return
            published = api("sendMessage", {"chat_id": CHANNEL_ID, "text": order["ad_text"]})
            if not published:
                if chat_id is not None:
                    send(chat_id, "Не удалось опубликовать. Проверьте CHANNEL_ID и права бота в канале.")
                return
            conn.execute("UPDATE orders SET status='published' WHERE order_id=?", (order_id,))
            send(order["user_id"], f"Ваша реклама (заявка №{order_id}) опубликована.")
            if chat_id is not None:
                send(chat_id, f"Заявка №{order_id} опубликована в канале.")
        else:
            conn.execute("UPDATE orders SET status='rejected' WHERE order_id=?", (order_id,))
            send(order["user_id"], f"Заявка №{order_id} отклонена. Если это ошибка, свяжитесь с администратором.")
            if chat_id is not None:
                send(chat_id, f"Заявка №{order_id} отклонена.")

    if chat_id is not None and message_id is not None:
        api("editMessageReplyMarkup", {"chat_id": chat_id, "message_id": message_id, "reply_markup": {"inline_keyboard": []}})


def handle_update(update: dict[str, Any]) -> None:
    callback = update.get("callback_query")
    if callback:
        handle_callback(callback)
        return
    message = update.get("message")
    if not message or not message.get("from"):
        return
    text = message.get("text", "")
    user_id = message["from"]["id"]
    chat_id = message["chat"]["id"]
    if text.startswith("/start"):
        set_state(user_id, "")
        send(chat_id, f"Бот размещает рекламу в нашем Telegram-канале. Стоимость — {PRICE} за одно текстовое объявление.", home_keyboard())
    elif text.startswith("/cancel"):
        set_state(user_id, "")
        send(chat_id, "Оформление отменено.", home_keyboard())
    elif get_state(user_id) == "waiting_ad":
        handle_ad(message)
    else:
        send(chat_id, "Нажмите кнопку ниже, чтобы оформить рекламу.", home_keyboard())


def main() -> None:
    if not BOT_TOKEN:
        raise SystemExit("Укажите BOT_TOKEN в файле .env. См. README.md.")
    if not ADMIN_ID:
        raise SystemExit("Укажите ADMIN_ID в файле .env. См. README.md.")
    init_db()
    print("Бот запущен. Для остановки нажмите Ctrl+C.")
    offset = 0
    while True:
        try:
            updates = api("getUpdates", {"offset": offset, "timeout": 30, "allowed_updates": ["message", "callback_query"]})
            if updates is None:
                time.sleep(5)
                continue
            for update in updates:
                offset = update["update_id"] + 1
                handle_update(update)
        except KeyboardInterrupt:
            print("\nБот остановлен.")
            break
        except Exception as exc:
            print(f"Ошибка обработки: {exc}")
            time.sleep(2)


if __name__ == "__main__":
    main()
