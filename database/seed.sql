-- DriveWise (Carma) Database Seed Data
-- Sample data for development and testing

-- Insert demo users
INSERT INTO users (name, income, credit_score, preferences, created_at) VALUES
('Alice Johnson', 75000, 720, '{"lifestyle": "family", "priority": "safety", "preference": "hybrid"}', datetime('now', '-30 days')),
('Bob Smith', 50000, 680, '{"lifestyle": "commuter", "priority": "efficiency", "preference": "sedan"}', datetime('now', '-25 days')),
('Charlie Brown', 90000, 780, '{"lifestyle": "adventure", "priority": "capability", "preference": "truck"}', datetime('now', '-20 days')),
('Diana Martinez', 65000, 710, '{"lifestyle": "eco", "priority": "environment", "preference": "electric"}', datetime('now', '-15 days')),
('Ethan Davis', 85000, 740, '{"lifestyle": "family", "priority": "space", "preference": "suv"}', datetime('now', '-10 days'));

-- Insert sample financing sessions
INSERT INTO sessions (user_id, plan_type, monthly_payment, interest_rate, created_at) VALUES
(1, 'financing', 485.50, 4.0, datetime('now', '-28 days')),
(1, 'leasing', 320.00, 3.5, datetime('now', '-27 days')),
(2, 'financing', 360.75, 5.5, datetime('now', '-23 days')),
(2, 'leasing', 245.00, 4.8, datetime('now', '-22 days')),
(3, 'financing', 610.25, 3.0, datetime('now', '-18 days')),
(3, 'financing', 515.00, 3.2, datetime('now', '-17 days')),
(4, 'leasing', 395.00, 4.5, datetime('now', '-13 days')),
(4, 'financing', 450.50, 4.2, datetime('now', '-12 days')),
(5, 'financing', 575.00, 3.8, datetime('now', '-8 days')),
(5, 'financing', 620.00, 3.5, datetime('now', '-7 days'));

-- Insert car recommendation history
INSERT INTO recommendations (model_name, budget_range, lifestyle_tag, created_at) VALUES
('Toyota RAV4', '$30,000 - $42,000', 'adventure', datetime('now', '-28 days')),
('Toyota Camry', '$28,000 - $36,000', 'family', datetime('now', '-27 days')),
('Toyota Corolla', '$22,000 - $28,000', 'commuter', datetime('now', '-23 days')),
('Toyota Tacoma', '$32,000 - $48,000', 'work', datetime('now', '-18 days')),
('Toyota Prius', '$28,000 - $35,000', 'eco', datetime('now', '-13 days')),
('Toyota Highlander', '$38,000 - $52,000', 'family', datetime('now', '-8 days')),
('Toyota RAV4', '$30,000 - $42,000', 'family', datetime('now', '-5 days')),
('Toyota Camry Hybrid', '$30,000 - $38,000', 'eco', datetime('now', '-4 days')),
('Toyota Corolla Cross', '$25,000 - $32,000', 'commuter', datetime('now', '-3 days')),
('Toyota 4Runner', '$42,000 - $55,000', 'adventure', datetime('now', '-2 days')),
('Toyota Sienna', '$38,000 - $52,000', 'family', datetime('now', '-1 day')),
('Toyota Tundra', '$40,000 - $75,000', 'work', datetime('now'));

-- Query to verify data
-- SELECT 'Users Count:' as label, COUNT(*) as count FROM users
-- UNION ALL
-- SELECT 'Sessions Count:', COUNT(*) FROM sessions
-- UNION ALL
-- SELECT 'Recommendations Count:', COUNT(*) FROM recommendations;