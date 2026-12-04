create extension if not exists pgcrypto;

create table public.catalog_products (
  id bigint primary key,
  name text not null,
  price_ksh bigint not null check (price_ksh > 0),
  variants jsonb not null default '[]'::jsonb,
  variant_prices jsonb not null default '{}'::jsonb
);

insert into public.catalog_products (id, name, price_ksh, variants, variant_prices) values
  (59, 'Oval Fluted Pedestal Dining Set', 95000, '["6-Seater"]'::jsonb, '{}'::jsonb),
  (60, 'Keenu L-Shape Sectional Sofa', 125000, '["5-Seater", "6-Seater"]'::jsonb, '{}'::jsonb),
  (61, 'Bison Three-Piece Living Set', 98000, '["3-Seater + Chairs"]'::jsonb, '{}'::jsonb),
  (62, 'Bison Glass Coffee Table', 48000, '["Standard"]'::jsonb, '{}'::jsonb),
  (63, 'Oval Modern Dining Set', 88000, '["6-Seater"]'::jsonb, '{}'::jsonb),
  (64, 'Classic Beige Coffee Table Set', 42000, '["2 Pieces"]'::jsonb, '{}'::jsonb),
  (65, 'Six-Seater Circular Dining Set', 115000, '["6-Seater"]'::jsonb, '{}'::jsonb),
  (66, 'White High-Gloss Layered Coffee Table', 36000, '["Standard"]'::jsonb, '{}'::jsonb),
  (67, 'Christelle Three-Piece Sectional Sofa', 110000, '["3-Piece"]'::jsonb, '{}'::jsonb),
  (68, 'Modern White Living Room Set', 185000, '["Sofa + Chairs"]'::jsonb, '{}'::jsonb),
  (69, 'Ivory Upholstered Sofa Set', 138000, '["3-Seater", "5-Seater"]'::jsonb, '{}'::jsonb),
  (70, 'Walnut Dining Set with Upholstered Chairs', 92000, '["6-Seater", "8-Seater"]'::jsonb, '{}'::jsonb),
  (71, 'Gold-Carved Six-Seater Dining Set', 145000, '["6-Seater"]'::jsonb, '{}'::jsonb),
  (72, 'Dark Wood Storage Coffee Table', 56000, '["Standard"]'::jsonb, '{}'::jsonb),
  (73, 'Rattan Glass-Top Coffee Table', 39000, '["Standard"]'::jsonb, '{}'::jsonb),
  (7, 'Budget & Mainstream Sneakers', 600, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (8, 'Nike Air Force 1', 4500, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (9, 'Puma Suede Classic', 3500, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (19, 'Vans Old Skool', 2800, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (20, 'ALagzi Sneakers', 789, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (21, 'Clarks Formal Shoes', 5000, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (22, 'Christian Louboutin', 259000, '["EU 39", "EU 40", "EU 41", "EU 42", "EU 43"]'::jsonb, '{}'::jsonb),
  (23, 'Versace Sneakers', 119000, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (24, 'Louis Vuitton Sneakers', 92000, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (25, 'Nike Dunk Low', 175000, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (26, 'Pharell x Adidas NMD', 21000, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (27, 'Zegna Wing-Tip Brogues', 41300, '["EU 39", "EU 40", "EU 41", "EU 42", "EU 43"]'::jsonb, '{}'::jsonb),
  (30, 'Santonis Handcrafted Shoes', 41300, '["EU 39", "EU 40", "EU 41", "EU 42", "EU 43"]'::jsonb, '{}'::jsonb),
  (28, 'SHJO Training Boots', 1970, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (29, 'Genuine Leather School Shoes', 1000, '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb, '{}'::jsonb),
  (31, 'Christian Louboutin Prezzo', 105000, '["EU 39", "EU 40", "EU 41", "EU 42", "EU 43"]'::jsonb, '{}'::jsonb),
  (32, 'Exotic-Skin Luxury Shoes', 400000, '["EU 39", "EU 40", "EU 41", "EU 42", "EU 43"]'::jsonb, '{}'::jsonb),
  (10, 'Mitumba Single Item (Gikomba)', 50, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (11, 'Mitumba Premium / Near-New', 500, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (12, 'Mitumba Bale Mixed, Grade 1', 10000, '["Mixed bale"]'::jsonb, '{}'::jsonb),
  (33, 'Maasai Shuka with Beadwork', 50000, '["Standard"]'::jsonb, '{}'::jsonb),
  (34, 'Gomesi Cotton', 13000, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (35, 'Gomesi Silk / Embroidered', 50000, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (36, 'Dirac Swahili', 2000, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (37, 'Kaunda Suit', 5500, '["S", "M", "L", "XL", "XXL"]'::jsonb, '{}'::jsonb),
  (38, 'Boubou Kaftan', 699, '["S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (39, 'Buy More Mall Maxi Dress', 699, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (40, 'Bodycon Dress', 699, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (41, 'Velvet Evening Gown', 1499, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (42, 'Mens T-shirts 3-Pack', 650, '["S", "M", "L", "XL", "XXL"]'::jsonb, '{}'::jsonb),
  (43, 'Mens Slim-Fit Jeans', 805, '["28", "30", "32", "34", "36"]'::jsonb, '{}'::jsonb),
  (44, 'Mens Official Trousers 2-Pack', 2089, '["28", "30", "32", "34", "36"]'::jsonb, '{}'::jsonb),
  (45, 'Mens Cotton Shirts 5-Pack', 3666, '["S", "M", "L", "XL", "XXL"]'::jsonb, '{}'::jsonb),
  (46, 'Oxford Dress Shoes', 1192, '["US 7", "US 8", "US 9", "US 10", "US 11"]'::jsonb, '{}'::jsonb),
  (47, 'Vivo Fashion Drop-Waist Maxi Dress', 7400, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (48, 'Myst Kenya Dress / Jacket', 13500, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (49, 'Nawiri Skirt Set', 6240, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (50, 'Nawiri Denim Pants', 6950, '["28", "30", "32", "34", "36"]'::jsonb, '{}'::jsonb),
  (51, 'Nawiri Sweater', 3950, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (52, 'Kitu Kali Tee', 999, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (53, 'Kitu Kali Hoodie', 1999, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (54, 'Siri Studio Bespoke / Ready-to-Wear', 2500, '["Made to order", "XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (55, 'Ikojn Womens Wear', 1500, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (56, 'Obsidian Handwoven Viondo Bag', 5000, '["Standard"]'::jsonb, '{}'::jsonb),
  (57, 'Ohana Swimwear', 2500, '["XS", "S", "M", "L", "XL"]'::jsonb, '{}'::jsonb),
  (58, 'Rynah by Rynah Custom Wedding Gown', 60000, '["Made to measure"]'::jsonb, '{}'::jsonb)
on conflict (id) do update set
  name = excluded.name,
  price_ksh = excluded.price_ksh,
  variants = excluded.variants,
  variant_prices = excluded.variant_prices;

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending_payment' check (status in ('pending_payment', 'processing', 'cancelled')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed')),
  amount_ksh bigint not null check (amount_ksh > 0),
  shipping_name text not null,
  phone text not null,
  delivery_address text not null,
  delivery_town text not null,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id bigint not null,
  product_name text not null,
  variant text,
  quantity integer not null check (quantity between 1 and 20),
  unit_price_ksh bigint not null check (unit_price_ksh > 0)
);

create table public.mpesa_payments (
  id bigint generated always as identity primary key,
  order_id uuid not null unique references public.orders(id) on delete cascade,
  checkout_request_id text unique,
  merchant_request_id text,
  receipt_number text unique,
  status text not null default 'initiating' check (status in ('initiating', 'pending', 'paid', 'failed')),
  result_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.catalog_products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.mpesa_payments enable row level security;

create policy "Customers can read their own orders"
  on public.orders for select to authenticated using (auth.uid() = user_id);
create policy "Customers can read items from their own orders"
  on public.order_items for select to authenticated
  using (exists (select 1 from public.orders where orders.id = order_items.order_id and orders.user_id = auth.uid()));

revoke all on public.catalog_products, public.mpesa_payments from anon, authenticated;
revoke insert, update, delete on public.orders, public.order_items from anon, authenticated;
grant select on public.orders, public.order_items to authenticated;

create or replace function public.create_order_for_mpesa(p_items jsonb, p_delivery jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_user_id uuid := auth.uid();
  v_item jsonb;
  v_line jsonb;
  v_product public.catalog_products%rowtype;
  v_product_id bigint;
  v_quantity integer;
  v_variant text;
  v_unit_price bigint;
  v_amount bigint := 0;
  v_phone text;
  v_lines jsonb := '[]'::jsonb;
  v_order_id uuid;
begin
  if v_user_id is null then raise exception 'Sign in is required to place an order'; end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'Cart must be a list of products';
  end if;
  if jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 50 then
    raise exception 'Cart must contain between 1 and 50 items';
  end if;
  if p_delivery is null or jsonb_typeof(p_delivery) <> 'object'
     or length(trim(coalesce(p_delivery->>'name', ''))) not between 2 and 100
     or length(trim(coalesce(p_delivery->>'address', ''))) not between 5 and 300
     or length(trim(coalesce(p_delivery->>'town', ''))) not between 2 and 100 then
    raise exception 'Valid delivery name, address, and town are required';
  end if;
  v_phone := regexp_replace(coalesce(p_delivery->>'phone', ''), '[^0-9]', '', 'g');
  if v_phone ~ '^0[17][0-9]{8}$' then
    v_phone := '254' || substr(v_phone, 2);
  end if;
  if v_phone !~ '^254[17][0-9]{8}$' then raise exception 'Enter a valid Kenyan M-Pesa phone number'; end if;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    if coalesce(v_item->>'productId', '') !~ '^[0-9]{1,10}$'
       or coalesce(v_item->>'quantity', '') !~ '^[0-9]{1,2}$' then
      raise exception 'Invalid product or quantity in cart';
    end if;
    v_product_id := (v_item->>'productId')::bigint;
    v_quantity := (v_item->>'quantity')::integer;
    v_variant := nullif(trim(v_item->>'variant'), '');
    if v_quantity < 1 or v_quantity > 20 then raise exception 'Quantity must be between 1 and 20'; end if;

    select * into v_product from public.catalog_products where id = v_product_id;
    if not found then raise exception 'Product % is not available for M-Pesa checkout', v_product_id; end if;
    if jsonb_array_length(v_product.variants) > 0 and not coalesce(v_product.variants ? v_variant, false) then
      raise exception 'Selected product option is invalid';
    end if;
    if jsonb_array_length(v_product.variants) = 0 and v_variant is not null then
      raise exception 'This product does not have selectable options';
    end if;
    v_unit_price := coalesce((v_product.variant_prices->>v_variant)::bigint, v_product.price_ksh);
    v_amount := v_amount + v_unit_price * v_quantity;
    v_lines := v_lines || jsonb_build_array(jsonb_build_object(
      'product_id', v_product.id,
      'product_name', v_product.name,
      'variant', v_variant,
      'quantity', v_quantity,
      'unit_price_ksh', v_unit_price
    ));
  end loop;

  if v_amount < 1 or v_amount > 250000 then raise exception 'M-Pesa checkout total must be between KSh 1 and KSh 250,000'; end if;
  insert into public.orders (user_id, amount_ksh, shipping_name, phone, delivery_address, delivery_town)
  values (v_user_id, v_amount, trim(p_delivery->>'name'), v_phone, trim(p_delivery->>'address'), trim(p_delivery->>'town'))
  returning id into v_order_id;

  for v_line in select value from jsonb_array_elements(v_lines)
  loop
    insert into public.order_items (order_id, product_id, product_name, variant, quantity, unit_price_ksh)
    values (v_order_id, (v_line->>'product_id')::bigint, v_line->>'product_name', v_line->>'variant',
      (v_line->>'quantity')::integer, (v_line->>'unit_price_ksh')::bigint);
  end loop;
  insert into public.mpesa_payments (order_id) values (v_order_id);
  return jsonb_build_object('orderId', v_order_id, 'amountKsh', v_amount, 'phone', v_phone);
end;
$$;

revoke all on function public.create_order_for_mpesa(jsonb, jsonb) from public, anon;
grant execute on function public.create_order_for_mpesa(jsonb, jsonb) to authenticated;
