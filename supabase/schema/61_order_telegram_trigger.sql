-- 61 · Fix: Telegram «🛒 Нове замовлення» was not sent. The original trigger (07_notifications) was called orders_notify;
--      a later migration created the customer-notifications trigger with the same name (drop trigger if exists orders_notify),
--      which silently replaced it. The Telegram trigger is back under its own name.
drop trigger if exists orders_telegram_new on public.orders;
create trigger orders_telegram_new after insert on public.orders for each row execute function private.notify_new_order();
