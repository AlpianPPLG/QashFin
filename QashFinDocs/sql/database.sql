-- ============================================
-- QashFin Database Schema
-- Version: 1.0
-- Database: MySQL 8.x
-- Date: 10 Maret 2026
-- ============================================

-- ============================================
-- SECTION 1: DATABASE SETUP
-- ============================================

-- Create database
CREATE DATABASE IF NOT EXISTS qashfin
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Use database
USE qashfin;

-- ============================================
-- SECTION 2: DROP EXISTING TABLES (if any)
-- ============================================

-- Drop tables in correct order (respecting foreign keys)
DROP TABLE IF EXISTS savings_modes;
DROP TABLE IF EXISTS budgets;
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

-- ============================================
-- SECTION 3: CREATE TABLES
-- ============================================

-- -------------------------------------------
-- Table: users
-- Description: Store user account information
-- -------------------------------------------
CREATE TABLE users (
    id VARCHAR(36) NOT NULL,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    monthly_income INT NOT NULL DEFAULT 0,
    savings_target INT NOT NULL DEFAULT 10,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL DEFAULT NULL,
    
    -- Primary Key
    PRIMARY KEY (id),
    
    -- Unique Constraints
    CONSTRAINT uq_users_email UNIQUE (email),
    
    -- Check Constraints
    CONSTRAINT chk_users_savings_target CHECK (savings_target >= 0 AND savings_target <= 100),
    CONSTRAINT chk_users_monthly_income CHECK (monthly_income >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Index for email lookup
CREATE INDEX idx_users_email ON users(email);

-- Index for soft delete queries
CREATE INDEX idx_users_deleted_at ON users(deleted_at);


-- -------------------------------------------
-- Table: categories
-- Description: Transaction and budget categories
-- -------------------------------------------
CREATE TABLE categories (
    id VARCHAR(36) NOT NULL,
    name VARCHAR(100) NOT NULL,
    type ENUM('INCOME', 'EXPENSE') NOT NULL,
    icon VARCHAR(10) NOT NULL DEFAULT '📦',
    color VARCHAR(7) NOT NULL DEFAULT '#6b7280',
    is_essential BOOLEAN NOT NULL DEFAULT FALSE,
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    -- Primary Key
    PRIMARY KEY (id),
    
    -- Unique Constraints
    CONSTRAINT uq_categories_name_type UNIQUE (name, type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Index for type filtering
CREATE INDEX idx_categories_type ON categories(type);

-- Index for default categories
CREATE INDEX idx_categories_default ON categories(is_default);


-- -------------------------------------------
-- Table: transactions
-- Description: Income and expense transactions
-- -------------------------------------------
CREATE TABLE transactions (
    id VARCHAR(36) NOT NULL,
    user_id VARCHAR(36) NOT NULL,
    category_id VARCHAR(36) NOT NULL,
    amount INT NOT NULL,
    type ENUM('INCOME', 'EXPENSE') NOT NULL,
    description VARCHAR(255) NULL DEFAULT NULL,
    date DATE NOT NULL,
    is_non_essential BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Primary Key
    PRIMARY KEY (id),
    
    -- Foreign Keys
    CONSTRAINT fk_transactions_user 
        FOREIGN KEY (user_id) REFERENCES users(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
    
    CONSTRAINT fk_transactions_category 
        FOREIGN KEY (category_id) REFERENCES categories(id) 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE,
    
    -- Check Constraints
    CONSTRAINT chk_transactions_amount CHECK (amount > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Index for user's transactions
CREATE INDEX idx_transactions_user_id ON transactions(user_id);

-- Index for date filtering
CREATE INDEX idx_transactions_date ON transactions(date);

-- Index for category filtering
CREATE INDEX idx_transactions_category_id ON transactions(category_id);

-- Composite index for user + date queries
CREATE INDEX idx_transactions_user_date ON transactions(user_id, date);

-- Composite index for type filtering
CREATE INDEX idx_transactions_type ON transactions(type);

-- Composite index for monthly reports
CREATE INDEX idx_transactions_user_type_date ON transactions(user_id, type, date);


-- -------------------------------------------
-- Table: budgets
-- Description: Monthly budget limits per category
-- -------------------------------------------
CREATE TABLE budgets (
    id VARCHAR(36) NOT NULL,
    user_id VARCHAR(36) NOT NULL,
    category_id VARCHAR(36) NOT NULL,
    amount INT NOT NULL,
    spent INT NOT NULL DEFAULT 0,
    period DATE NOT NULL,
    warning_at INT NOT NULL DEFAULT 80,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Primary Key
    PRIMARY KEY (id),
    
    -- Foreign Keys
    CONSTRAINT fk_budgets_user 
        FOREIGN KEY (user_id) REFERENCES users(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
    
    CONSTRAINT fk_budgets_category 
        FOREIGN KEY (category_id) REFERENCES categories(id) 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE,
    
    -- Unique Constraints (one budget per category per month per user)
    CONSTRAINT uq_budgets_user_category_period UNIQUE (user_id, category_id, period),
    
    -- Check Constraints
    CONSTRAINT chk_budgets_amount CHECK (amount > 0),
    CONSTRAINT chk_budgets_spent CHECK (spent >= 0),
    CONSTRAINT chk_budgets_warning_at CHECK (warning_at >= 1 AND warning_at <= 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Index for user's budgets
CREATE INDEX idx_budgets_user_id ON budgets(user_id);

-- Index for period lookup
CREATE INDEX idx_budgets_period ON budgets(period);

-- Composite index for monthly budget query
CREATE INDEX idx_budgets_user_period ON budgets(user_id, period);


-- -------------------------------------------
-- Table: savings_modes
-- Description: Automatic savings mode settings
-- -------------------------------------------
CREATE TABLE savings_modes (
    id VARCHAR(36) NOT NULL,
    user_id VARCHAR(36) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT FALSE,
    activated_at DATETIME NULL DEFAULT NULL,
    threshold INT NOT NULL DEFAULT 500000,
    daily_allowance INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Primary Key
    PRIMARY KEY (id),
    
    -- Foreign Keys
    CONSTRAINT fk_savings_modes_user 
        FOREIGN KEY (user_id) REFERENCES users(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
    
    -- Unique Constraints (one savings mode per user)
    CONSTRAINT uq_savings_modes_user UNIQUE (user_id),
    
    -- Check Constraints
    CONSTRAINT chk_savings_modes_threshold CHECK (threshold >= 0),
    CONSTRAINT chk_savings_modes_daily_allowance CHECK (daily_allowance >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================
-- SECTION 4: INSERT DEFAULT CATEGORIES
-- ============================================

-- Expense Categories
INSERT INTO categories (id, name, type, icon, color, is_essential, is_default) VALUES
('cat_expense_001', 'Makanan', 'EXPENSE', '🍔', '#f97316', TRUE, TRUE),
('cat_expense_002', 'Transportasi', 'EXPENSE', '🚗', '#3b82f6', TRUE, TRUE),
('cat_expense_003', 'Belanja', 'EXPENSE', '🛒', '#ec4899', FALSE, TRUE),
('cat_expense_004', 'Tagihan', 'EXPENSE', '💡', '#8b5cf6', TRUE, TRUE),
('cat_expense_005', 'Hiburan', 'EXPENSE', '🎮', '#06b6d4', FALSE, TRUE),
('cat_expense_006', 'Kesehatan', 'EXPENSE', '💊', '#22c55e', TRUE, TRUE),
('cat_expense_007', 'Pendidikan', 'EXPENSE', '📚', '#eab308', TRUE, TRUE),
('cat_expense_008', 'Lainnya', 'EXPENSE', '📦', '#6b7280', FALSE, TRUE);

-- Income Categories
INSERT INTO categories (id, name, type, icon, color, is_essential, is_default) VALUES
('cat_income_001', 'Gaji', 'INCOME', '💰', '#22c55e', FALSE, TRUE),
('cat_income_002', 'Freelance', 'INCOME', '💻', '#3b82f6', FALSE, TRUE),
('cat_income_003', 'Investasi', 'INCOME', '📈', '#8b5cf6', FALSE, TRUE),
('cat_income_004', 'Bonus', 'INCOME', '🎁', '#f59e0b', FALSE, TRUE),
('cat_income_005', 'Lainnya', 'INCOME', '💵', '#6b7280', FALSE, TRUE);


-- ============================================
-- SECTION 5: STORED PROCEDURES
-- ============================================

DELIMITER //

-- -------------------------------------------
-- Procedure: sp_get_monthly_summary
-- Description: Get income/expense summary for a month
-- -------------------------------------------
CREATE PROCEDURE sp_get_monthly_summary(
    IN p_user_id VARCHAR(36),
    IN p_year INT,
    IN p_month INT
)
BEGIN
    SELECT 
        COALESCE(SUM(CASE WHEN type = 'INCOME' THEN amount ELSE 0 END), 0) AS total_income,
        COALESCE(SUM(CASE WHEN type = 'EXPENSE' THEN amount ELSE 0 END), 0) AS total_expense,
        COALESCE(SUM(CASE WHEN type = 'INCOME' THEN amount ELSE -amount END), 0) AS net_balance,
        COUNT(*) AS total_transactions
    FROM transactions
    WHERE user_id = p_user_id
      AND YEAR(date) = p_year
      AND MONTH(date) = p_month;
END //


-- -------------------------------------------
-- Procedure: sp_get_category_breakdown
-- Description: Get spending breakdown by category
-- -------------------------------------------
CREATE PROCEDURE sp_get_category_breakdown(
    IN p_user_id VARCHAR(36),
    IN p_year INT,
    IN p_month INT,
    IN p_type ENUM('INCOME', 'EXPENSE')
)
BEGIN
    SELECT 
        c.id,
        c.name,
        c.icon,
        c.color,
        c.is_essential,
        COALESCE(SUM(t.amount), 0) AS total_amount,
        COUNT(t.id) AS transaction_count
    FROM categories c
    LEFT JOIN transactions t ON t.category_id = c.id 
        AND t.user_id = p_user_id
        AND YEAR(t.date) = p_year
        AND MONTH(t.date) = p_month
    WHERE c.type = p_type
    GROUP BY c.id
    ORDER BY total_amount DESC;
END //


-- -------------------------------------------
-- Procedure: sp_get_budget_status
-- Description: Get all budgets with status for a month
-- -------------------------------------------
CREATE PROCEDURE sp_get_budget_status(
    IN p_user_id VARCHAR(36),
    IN p_period DATE
)
BEGIN
    SELECT 
        b.id,
        b.amount AS budget_limit,
        b.spent,
        b.warning_at,
        (b.amount - b.spent) AS remaining,
        ROUND((b.spent / b.amount) * 100, 2) AS usage_percentage,
        CASE 
            WHEN b.spent > b.amount THEN 'OVER_BUDGET'
            WHEN (b.spent / b.amount * 100) >= b.warning_at THEN 'WARNING'
            ELSE 'OK'
        END AS status,
        c.id AS category_id,
        c.name AS category_name,
        c.icon AS category_icon,
        c.color AS category_color
    FROM budgets b
    JOIN categories c ON b.category_id = c.id
    WHERE b.user_id = p_user_id
      AND b.period = p_period
    ORDER BY usage_percentage DESC;
END //


-- -------------------------------------------
-- Procedure: sp_calculate_user_balance
-- Description: Calculate total balance for a user
-- -------------------------------------------
CREATE PROCEDURE sp_calculate_user_balance(
    IN p_user_id VARCHAR(36)
)
BEGIN
    SELECT 
        COALESCE(SUM(CASE WHEN type = 'INCOME' THEN amount ELSE 0 END), 0) AS total_income,
        COALESCE(SUM(CASE WHEN type = 'EXPENSE' THEN amount ELSE 0 END), 0) AS total_expense,
        COALESCE(SUM(CASE WHEN type = 'INCOME' THEN amount ELSE -amount END), 0) AS current_balance
    FROM transactions
    WHERE user_id = p_user_id;
END //


-- -------------------------------------------
-- Procedure: sp_check_savings_mode_trigger
-- Description: Check if savings mode should be activated
-- -------------------------------------------
CREATE PROCEDURE sp_check_savings_mode_trigger(
    IN p_user_id VARCHAR(36),
    OUT p_should_activate BOOLEAN,
    OUT p_current_balance INT,
    OUT p_threshold INT
)
BEGIN
    DECLARE v_balance INT DEFAULT 0;
    DECLARE v_threshold INT DEFAULT 500000;
    DECLARE v_budget_usage DECIMAL(5,2) DEFAULT 0;
    
    -- Get current balance
    SELECT COALESCE(SUM(CASE WHEN type = 'INCOME' THEN amount ELSE -amount END), 0)
    INTO v_balance
    FROM transactions
    WHERE user_id = p_user_id;
    
    -- Get threshold from savings_modes
    SELECT COALESCE(threshold, 500000)
    INTO v_threshold
    FROM savings_modes
    WHERE user_id = p_user_id;
    
    -- Get current month budget usage
    SELECT COALESCE(
        (SUM(spent) / NULLIF(SUM(amount), 0)) * 100,
        0
    )
    INTO v_budget_usage
    FROM budgets
    WHERE user_id = p_user_id
      AND period = DATE_FORMAT(CURRENT_DATE, '%Y-%m-01');
    
    -- Set output parameters
    SET p_current_balance = v_balance;
    SET p_threshold = v_threshold;
    
    -- Check conditions
    IF v_balance < v_threshold OR v_budget_usage > 90 THEN
        SET p_should_activate = TRUE;
    ELSE
        SET p_should_activate = FALSE;
    END IF;
END //


DELIMITER ;


-- ============================================
-- SECTION 6: TRIGGERS
-- ============================================

DELIMITER //

-- -------------------------------------------
-- Trigger: tr_update_budget_on_transaction_insert
-- Description: Update budget spent when transaction added
-- -------------------------------------------
CREATE TRIGGER tr_update_budget_on_transaction_insert
AFTER INSERT ON transactions
FOR EACH ROW
BEGIN
    IF NEW.type = 'EXPENSE' THEN
        UPDATE budgets
        SET spent = spent + NEW.amount
        WHERE user_id = NEW.user_id
          AND category_id = NEW.category_id
          AND period = DATE_FORMAT(NEW.date, '%Y-%m-01');
    END IF;
END //


-- -------------------------------------------
-- Trigger: tr_update_budget_on_transaction_update
-- Description: Update budget spent when transaction updated
-- -------------------------------------------
CREATE TRIGGER tr_update_budget_on_transaction_update
AFTER UPDATE ON transactions
FOR EACH ROW
BEGIN
    -- If expense and same category/month, update difference
    IF OLD.type = 'EXPENSE' AND NEW.type = 'EXPENSE' 
       AND OLD.category_id = NEW.category_id 
       AND DATE_FORMAT(OLD.date, '%Y-%m') = DATE_FORMAT(NEW.date, '%Y-%m') THEN
        UPDATE budgets
        SET spent = spent - OLD.amount + NEW.amount
        WHERE user_id = NEW.user_id
          AND category_id = NEW.category_id
          AND period = DATE_FORMAT(NEW.date, '%Y-%m-01');
    
    -- If category or month changed, handle both
    ELSEIF OLD.type = 'EXPENSE' OR NEW.type = 'EXPENSE' THEN
        -- Subtract from old budget
        IF OLD.type = 'EXPENSE' THEN
            UPDATE budgets
            SET spent = spent - OLD.amount
            WHERE user_id = OLD.user_id
              AND category_id = OLD.category_id
              AND period = DATE_FORMAT(OLD.date, '%Y-%m-01');
        END IF;
        
        -- Add to new budget
        IF NEW.type = 'EXPENSE' THEN
            UPDATE budgets
            SET spent = spent + NEW.amount
            WHERE user_id = NEW.user_id
              AND category_id = NEW.category_id
              AND period = DATE_FORMAT(NEW.date, '%Y-%m-01');
        END IF;
    END IF;
END //


-- -------------------------------------------
-- Trigger: tr_update_budget_on_transaction_delete
-- Description: Update budget spent when transaction deleted
-- -------------------------------------------
CREATE TRIGGER tr_update_budget_on_transaction_delete
AFTER DELETE ON transactions
FOR EACH ROW
BEGIN
    IF OLD.type = 'EXPENSE' THEN
        UPDATE budgets
        SET spent = GREATEST(spent - OLD.amount, 0)
        WHERE user_id = OLD.user_id
          AND category_id = OLD.category_id
          AND period = DATE_FORMAT(OLD.date, '%Y-%m-01');
    END IF;
END //


DELIMITER ;


-- ============================================
-- SECTION 7: VIEWS
-- ============================================

-- -------------------------------------------
-- View: v_user_monthly_summary
-- Description: Monthly summary for all users
-- -------------------------------------------
CREATE VIEW v_user_monthly_summary AS
SELECT 
    u.id AS user_id,
    u.name AS user_name,
    DATE_FORMAT(t.date, '%Y-%m') AS month,
    COALESCE(SUM(CASE WHEN t.type = 'INCOME' THEN t.amount ELSE 0 END), 0) AS total_income,
    COALESCE(SUM(CASE WHEN t.type = 'EXPENSE' THEN t.amount ELSE 0 END), 0) AS total_expense,
    COALESCE(SUM(CASE WHEN t.type = 'INCOME' THEN t.amount ELSE -t.amount END), 0) AS net_amount,
    COUNT(t.id) AS transaction_count
FROM users u
LEFT JOIN transactions t ON u.id = t.user_id
WHERE u.deleted_at IS NULL
GROUP BY u.id, DATE_FORMAT(t.date, '%Y-%m');


-- -------------------------------------------
-- View: v_category_spending
-- Description: Spending by category with percentages
-- -------------------------------------------
CREATE VIEW v_category_spending AS
SELECT 
    t.user_id,
    DATE_FORMAT(t.date, '%Y-%m') AS month,
    c.id AS category_id,
    c.name AS category_name,
    c.icon AS category_icon,
    c.color AS category_color,
    c.is_essential,
    SUM(t.amount) AS total_amount,
    COUNT(t.id) AS transaction_count
FROM transactions t
JOIN categories c ON t.category_id = c.id
WHERE t.type = 'EXPENSE'
GROUP BY t.user_id, DATE_FORMAT(t.date, '%Y-%m'), c.id;


-- -------------------------------------------
-- View: v_budget_overview
-- Description: Budget status overview
-- -------------------------------------------
CREATE VIEW v_budget_overview AS
SELECT 
    b.id AS budget_id,
    b.user_id,
    b.period,
    c.name AS category_name,
    c.icon AS category_icon,
    c.color AS category_color,
    b.amount AS budget_limit,
    b.spent,
    (b.amount - b.spent) AS remaining,
    ROUND((b.spent / b.amount) * 100, 2) AS usage_percentage,
    b.warning_at,
    CASE 
        WHEN b.spent > b.amount THEN 'OVER_BUDGET'
        WHEN (b.spent / b.amount * 100) >= b.warning_at THEN 'WARNING'
        ELSE 'OK'
    END AS status
FROM budgets b
JOIN categories c ON b.category_id = c.id;


-- ============================================
-- SECTION 8: SAMPLE DATA (Development Only)
-- ============================================

-- Uncomment below to insert sample data for development

/*
-- Sample User
INSERT INTO users (id, email, name, password, monthly_income, savings_target) VALUES
('usr_001', 'rina@example.com', 'Rina Pratiwi', '$2a$12$LQv3c1yqBWVHxkd0LHAhOuz0BSbCCo4g.J.HaFmL3k4I.QJ9WyDGC', 5000000, 20);

-- Sample Savings Mode
INSERT INTO savings_modes (id, user_id, is_active, threshold, daily_allowance) VALUES
('sm_001', 'usr_001', FALSE, 500000, 0);

-- Sample Budgets (March 2026)
INSERT INTO budgets (id, user_id, category_id, amount, spent, period, warning_at) VALUES
('bgt_001', 'usr_001', 'cat_expense_001', 1500000, 0, '2026-03-01', 80),
('bgt_002', 'usr_001', 'cat_expense_002', 500000, 0, '2026-03-01', 80),
('bgt_003', 'usr_001', 'cat_expense_003', 300000, 0, '2026-03-01', 80),
('bgt_004', 'usr_001', 'cat_expense_004', 1000000, 0, '2026-03-01', 80),
('bgt_005', 'usr_001', 'cat_expense_005', 200000, 0, '2026-03-01', 80);

-- Sample Transactions
INSERT INTO transactions (id, user_id, category_id, amount, type, description, date) VALUES
('txn_001', 'usr_001', 'cat_income_001', 5000000, 'INCOME', 'Gaji bulan Maret', '2026-03-01'),
('txn_002', 'usr_001', 'cat_expense_001', 50000, 'EXPENSE', 'Makan siang', '2026-03-02'),
('txn_003', 'usr_001', 'cat_expense_002', 25000, 'EXPENSE', 'Ojol ke kantor', '2026-03-02'),
('txn_004', 'usr_001', 'cat_expense_001', 35000, 'EXPENSE', 'Kopi dan snack', '2026-03-02'),
('txn_005', 'usr_001', 'cat_expense_004', 500000, 'EXPENSE', 'Tagihan listrik', '2026-03-05');
*/


-- ============================================
-- SECTION 9: UTILITY QUERIES
-- ============================================

/*
-- Check database size
SELECT 
    table_name AS 'Table',
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Size (MB)'
FROM information_schema.tables
WHERE table_schema = 'qashfin'
ORDER BY (data_length + index_length) DESC;

-- Check indexes
SELECT 
    TABLE_NAME,
    INDEX_NAME,
    COLUMN_NAME,
    SEQ_IN_INDEX,
    NON_UNIQUE
FROM information_schema.STATISTICS
WHERE TABLE_SCHEMA = 'qashfin'
ORDER BY TABLE_NAME, INDEX_NAME, SEQ_IN_INDEX;

-- Check foreign keys
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'qashfin'
  AND REFERENCED_TABLE_NAME IS NOT NULL;
*/


-- ============================================
-- END OF SCHEMA
-- ============================================
