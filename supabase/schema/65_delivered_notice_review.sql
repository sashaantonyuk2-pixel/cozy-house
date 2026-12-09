-- 65. "Order delivered" notice: invite a review instead of suggesting a return.
--     Text in private.orders_notify(): 'We hope you love it! Share your thoughts with a quick review on the order page.'
--     (full function as in 40_customer_notifications.sql with this one line changed; existing notices updated the same way)
update public.customer_notifications set body = 'We hope you love it! Share your thoughts with a quick review on the order page.'
 where body = 'Enjoy! You can leave a review or start a return from the order page.';
