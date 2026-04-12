insert into roles (id, name) values
  ('00000000-0000-0000-0000-000000000001', 'admin'),
  ('00000000-0000-0000-0000-000000000002', 'aupair')
on conflict do nothing;

insert into users (id, full_name, email, role_id, locale) values
  ('11111111-1111-1111-1111-111111111111', 'Sam Family', 'family@example.com', '00000000-0000-0000-0000-000000000001', 'en'),
  ('22222222-2222-2222-2222-222222222222', 'Mila Au Pair', 'aupair@example.com', '00000000-0000-0000-0000-000000000002', 'en')
on conflict do nothing;

insert into task_templates (id, name, description, routine_type, repeat_rule, created_by) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', 'School day routine', 'Weekday home-care flow', 'mixed', 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR', '11111111-1111-1111-1111-111111111111'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2', 'Weekend routine', 'Flexible late-morning routine', 'mixed', 'FREQ=WEEKLY;BYDAY=SA,SU', '11111111-1111-1111-1111-111111111111'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa3', 'Swimming lesson day', 'Midweek activity support', 'afternoon', 'FREQ=WEEKLY;BYDAY=WE', '11111111-1111-1111-1111-111111111111')
on conflict do nothing;

-- One week of tasks
insert into tasks (title, description, done_means, task_date, time_window, priority, category, assigned_to, status, family_note, important, is_routine, template_id, created_by)
values
  ('Morning prep and wake kids', 'Dress kids and pack school bags', 'Kids dressed, teeth brushed, bags by door', current_date, '06:45–07:30', 'high', 'kids_routine', '22222222-2222-2222-2222-222222222222', 'not_started', 'Pack extra clothes today', true, true, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', '11111111-1111-1111-1111-111111111111'),
  ('Prepare breakfast', 'Serve fruit, yogurt, toast', 'Breakfast served before 07:45', current_date, '07:00–07:45', 'high', 'meals', '22222222-2222-2222-2222-222222222222', 'not_started', null, false, true, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', '11111111-1111-1111-1111-111111111111'),
  ('School drop-off', 'Drop kids at school gate', 'Kids safely checked in by 08:30', current_date, '08:00–08:30', 'high', 'school', '22222222-2222-2222-2222-222222222222', 'not_started', 'Remember art supplies', true, true, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', '11111111-1111-1111-1111-111111111111'),
  ('Tidy play area', 'Reset toys and floor', 'Toys in bins and floor clear', current_date + 1, '11:30–12:00', 'medium', 'cleaning', '22222222-2222-2222-2222-222222222222', 'not_started', null, false, true, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', '11111111-1111-1111-1111-111111111111'),
  ('Fold laundry', 'Fold and sort kids clothes', 'Two baskets folded by child', current_date + 2, '13:00–14:00', 'low', 'laundry', '22222222-2222-2222-2222-222222222222', 'not_started', null, false, true, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', '11111111-1111-1111-1111-111111111111'),
  ('Pack swimming bag', 'Prepare towel, suit, snack, bottle', 'Bag complete by 14:00', current_date + 2, '13:15–14:00', 'high', 'activities', '22222222-2222-2222-2222-222222222222', 'not_started', 'Bring extra hair ties', true, false, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa3', '11111111-1111-1111-1111-111111111111'),
  ('Dishwasher and kitchen cleanup', 'Load dishwasher and wipe counters', 'Kitchen reset after dinner', current_date + 3, '19:00–19:30', 'medium', 'cleaning', '22222222-2222-2222-2222-222222222222', 'not_started', null, false, true, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', '11111111-1111-1111-1111-111111111111');
