CREATE DATABASE transactions;

USE transactions;

CREATE TABLE clients(
id_client INT PRIMARY KEY UNIQUE,
client_name VARCHAR(255) NOT NULL,
address VARCHAR(255) NOT NULL,
phone VARCHAR(255) NOT NULL,
email VARCHAR(255) NOT NULL,
platform_used VARCHAR(255) NOT NULL
);

CREATE TABLE transaction_status(
id_status INT PRIMARY KEY,
transaction_status VARCHAR(150) NOT NULL
);

CREATE TABLE transactions(
id_transaction VARCHAR(255) PRIMARY KEY NOT NULL,
transaction_date  TIMESTAMP NOT NULL,
transaction_amount  INT NOT NULL,
id_status INT NOT NULL,
transaction_type VARCHAR(255) NOT NULL,
FOREIGN KEY (id_status) REFERENCES transaction_status(id_status)
);

CREATE TABLE invoices(
invoice_id VARCHAR(255) PRIMARY KEY NOT NULL,
id_transaction	VARCHAR(255) NOT NULL,
id_client INT NOT NULL,
billing_period VARCHAR(255) NOT NULL,
billed_amount INT NOT NULL,
amount_paid INT NOT NULL,
FOREIGN KEY (id_transaction) REFERENCES transactions(id_transaction),
FOREIGN KEY (id_client) REFERENCES clients(id_client)
);

select * from clients;
select * from transaction_status;
select * from transactions;
select * from invoices;