-- 39 · My account → Messages and Notifications.
--      * my_chats(): the signed-in customer's chat conversations (not custom-art chats) with the last message
--        and whether the shop replied after the customer's last message. Returns the conversation key only
--        to its owner, so the chat can be reopened on another device.
--      * profiles.marketing_opt_in / marketing_opt_at: the customer's choice to get offers and new arrivals by email.
alter table public.profiles
  add column if not exists marketing_opt_in boolean default false not null,
  add column if not exists marketing_opt_at timestamp with time zone;

create or replace function public.my_chats()
 returns jsonb
 language sql
 stable
 security definer
 set search_path to ''
as $function$
  select coalesce(jsonb_agg(jsonb_build_object(
      'key', t.visitor_key,
      'topic', t.topic,
      'status', t.status,
      'created_at', t.created_at,
      'last_at', t.last_at,
      'preview', t.last_preview,
      'order_no', (select o.order_no from public.orders o where o.id = t.order_id),
      'replied', exists (select 1 from public.chat_messages m where m.thread_id = t.id and m.sender = 'seller'
                          and m.created_at > coalesce(t.last_customer_at, t.created_at)),
      'count', (select count(*) from public.chat_messages m where m.thread_id = t.id)
    ) order by t.last_at desc nulls last), '[]'::jsonb)
  from public.chat_threads t
  where auth.uid() is not null and t.user_id = auth.uid() and t.art_request_id is null;
$function$;
revoke all on function public.my_chats() from public, anon;
grant execute on function public.my_chats() to authenticated;
