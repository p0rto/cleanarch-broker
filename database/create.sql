drop schema if exists cabroker;

create schema cabroker;

create table cabroker.account (
    account_id uuid primary key,
    name text,
    email text,
    document text,
    password text
);
