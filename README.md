# Women Who Lead Member Hub

Admin view of Women Who Lead members and events, plus the public first-time guest form (`#join`).

- `index.html` is the whole site: a single page. It holds no member data. Admins sign in with an emailed code and records load from Supabase.
- `#email` writes and sends to members through the `wwl-email` Supabase function, and lists what was sent. `#unsubscribe/<id>` is where the link in each email lands.
- `#payments` tracks yearly dues through the `wwl-dues` function. `#pay/<id>` is a member's own page, which hands off to Stripe Checkout.
- `#overview` and `#reports` are counted from live data. Surveys and the member-facing survey pages are marked not live yet.
- `#members` lists and edits members. `#events` shows Luma and non-Luma events with who registered and attended.
- `#join` is public and is embedded on womenwholead.info/join.
- `app/` holds the sources (`python3 app/assemble.py` rebuilds `index.html`). `build/` supplies the base styles and logo.

The earlier clickable demo with fictional data is in the git history (commit 0d2766d).
