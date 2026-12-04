insert into public.catalog_products (id, name, price_ksh, variants, variant_prices) values
  (1, 'Form Lounge Chair', 115700, '[]'::jsonb, '{}'::jsonb),
  (2, 'Contour Side Table', 54600, '[]'::jsonb, '{}'::jsonb),
  (3, 'Atelier Desk Lamp', 33800, '[]'::jsonb, '{}'::jsonb),
  (4, 'Meridian Sofa', 322400, '[]'::jsonb, '{}'::jsonb),
  (5, 'Arc Floor Lamp', 70200, '[]'::jsonb, '{}'::jsonb),
  (6, 'Sculpt Vase', 24050, '[]'::jsonb, '{}'::jsonb),
  (13, 'The Art of Simple Living', 4160, '["Hardcover", "Paperback"]'::jsonb, '{}'::jsonb),
  (14, 'A Field Guide to Form', 4940, '["Hardcover", "Paperback"]'::jsonb, '{}'::jsonb),
  (15, 'Collected Essays, Vol. 01', 3380, '["Hardcover", "Paperback"]'::jsonb, '{}'::jsonb),
  (16, 'No. 01 — Cedar & Fig', 16640, '["50 ml", "100 ml"]'::jsonb, '{"50 ml": 16640, "100 ml": 23140}'::jsonb),
  (17, 'No. 04 — After Rain', 16640, '["50 ml", "100 ml"]'::jsonb, '{"50 ml": 16640, "100 ml": 23140}'::jsonb),
  (18, 'No. 07 — Soft Amber', 17940, '["50 ml", "100 ml"]'::jsonb, '{"50 ml": 17940, "100 ml": 24440}'::jsonb)
on conflict (id) do update set
  name = excluded.name,
  price_ksh = excluded.price_ksh,
  variants = excluded.variants,
  variant_prices = excluded.variant_prices;
