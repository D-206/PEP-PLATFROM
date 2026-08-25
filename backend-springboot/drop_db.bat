@echo off
set "PGPASSWORD=4340"
"C:\Program Files\PostgreSQL\18\bin\dropdb.exe" -U postgres -h localhost -p 5432 --if-exists pep_db
"C:\Program Files\PostgreSQL\18\bin\createdb.exe" -U postgres -h localhost -p 5432 pep_db
