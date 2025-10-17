-- Insert sample transactions for testing
INSERT INTO transactions (type, amount, description, date) VALUES
  ('depot', 50000, 'Salaire mensuel', NOW() - INTERVAL '5 days'),
  ('retrait', 15000, 'Courses alimentaires', NOW() - INTERVAL '4 days'),
  ('depot', 25000, 'Freelance projet', NOW() - INTERVAL '3 days'),
  ('retrait', 8000, 'Transport', NOW() - INTERVAL '2 days'),
  ('retrait', 12000, 'Facture électricité', NOW() - INTERVAL '1 day'),
  ('depot', 30000, 'Vente en ligne', NOW());
