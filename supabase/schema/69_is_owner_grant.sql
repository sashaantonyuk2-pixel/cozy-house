-- 69. Fix: 59_auto_backups revoked private.is_owner() from PUBLIC, so signed-in users lost EXECUTE and every RLS policy
--     that calls it failed with "permission denied for function is_owner" (order page «Витрати і прибуток», Finance, expenses,
--     finance settings, deleting art requests). The function only says whether the caller is an owner.
grant execute on function private.is_owner() to authenticated;
