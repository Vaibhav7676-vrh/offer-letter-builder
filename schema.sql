CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('HR', 'Admin') DEFAULT 'HR',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE templates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    body_html LONGTEXT NOT NULL,
    placeholders_json JSON,
    version INT DEFAULT 1,
    created_by INT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE candidates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20),
    designation VARCHAR(100),
    department VARCHAR(100),
    source VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE offers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_id INT NOT NULL,
    template_id INT NOT NULL,
    salary DECIMAL(12,2) NOT NULL,
    joining_date DATE NOT NULL,
    generated_html LONGTEXT NOT NULL,
    status ENUM('Draft', 'Sent', 'Accepted', 'Rejected') DEFAULT 'Draft',
    current_version INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id),
    FOREIGN KEY (template_id) REFERENCES templates(id)
);

CREATE TABLE offer_versions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    offer_id INT NOT NULL,
    version INT NOT NULL,
    html_snapshot LONGTEXT NOT NULL,
    edited_by INT,
    edited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    change_note TEXT,
    FOREIGN KEY (offer_id) REFERENCES offers(id),
    FOREIGN KEY (edited_by) REFERENCES users(id)
);

CREATE TABLE offer_status_log (
    id INT PRIMARY KEY AUTO_INCREMENT,
    offer_id INT NOT NULL,
    from_status VARCHAR(20),
    to_status VARCHAR(20),
    changed_by INT,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    remark TEXT,
    FOREIGN KEY (offer_id) REFERENCES offers(id),
    FOREIGN KEY (changed_by) REFERENCES users(id)
);