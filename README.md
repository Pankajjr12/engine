assignment_engergy_ingestion_engine
(A) The architecture follows a modular design Devices ↓ Express API ↓ Controllers ↓ Sequelize ORM ↓ PostgreSQL

API Layer (Express) Handles HTTP requests Performs routing and request validation
Controller Layer Handles all business logic.
Data Persistence Layer Uses Sequelize ORM to interact with a relational database.
....................................................................................................................................

(B) Database Model Design

B. Data Strategy (Hot vs Cold Storage)
To handle millions of records per day, data is split into: Live Tables (Hot / Operational Store) Used for dashboards and current status meter_live vehicle_live

✔ One row per device ✔ Fast reads ✔ Updated using UPSERT

History Tables (Cold / Analytical Store) Used for analytics and reporting

meter_history vehicle_history

✔ Append-only ✔ Time-series data ✔ Indexed by (vehicleId, timestamp)

........................................................................................................

(C) Data Flow

a) Telemetry Ingestion Flow Device ↓ POST /v1/ingest ↓ Controller ↓ History Table (INSERT) ↓ Live Table (UPSERT)

b) Analytics Flow Client ↓ GET /v1/analytics/performance/:vehicleId ↓ Aggregate last 24h data ↓ Return performance metrics
      
 
