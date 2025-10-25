-- Fix sequences after seeding
SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));
SELECT setval('teams_id_seq', (SELECT MAX(id) FROM teams));
SELECT setval('tasks_id_seq', (SELECT MAX(id) FROM tasks));
SELECT setval('memberships_id_seq', (SELECT MAX(id) FROM memberships));
