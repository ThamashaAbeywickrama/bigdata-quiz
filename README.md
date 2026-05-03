# Big Data Quiz Application

A full-stack quiz application with user authentication, progress tracking, and 4 difficulty levels covering Big Data topics.

## Features

✨ **User Authentication**
- Register with username, email, and password
- Secure login system with bcrypt password hashing
- Session persistence

📊 **Progress Tracking**
- Save scores for each completed level
- Track overall progress across all levels
- Resume anytime - no need to complete in one session

🎯 **4 Difficulty Levels**
- **Level 1: Beginner** 💾 - Big Data Fundamentals & Basics
- **Level 2: Intermediate** 🗄️ - Spark, Data Processing & Storage
- **Level 3: Advanced** ⚡ - Streaming & Real-time Processing
- **Level 4: Expert** 🚀 - Advanced Architectures & Optimization

🎨 **Modern UI**
- Purple/teal gradient theme with animated stars
- Responsive design works on all devices
- Beautiful teal/purple interface
- Completed levels highlighted in purple
- Real-time score tracking
- Interactive leaderboard

## Tech Stack

### Backend
- **Node.js** with Express.js
- **SQLite** database for data persistence
- **bcryptjs** for password encryption
- **CORS** enabled for API access

### Frontend
- Pure HTML/CSS/JavaScript (no frameworks)
- Modern ES6+ JavaScript
- Responsive design
- Session storage for user state

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start the Server

**Development mode**:
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:3000`

### Step 3: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Topics Covered

### Level 1: Fundamentals
- 3 V's of Big Data
- Hadoop & HDFS
- MapReduce
- NoSQL Databases
- ETL Processes

### Level 2: Intermediate
- Apache Spark & RDDs
- CAP Theorem
- Apache Hive & Pig
- YARN
- Columnar Storage (Parquet)
- Apache HBase

### Level 3: Advanced
- Apache Kafka
- Stream Processing
- Apache Flink
- Eventual Consistency
- Apache Cassandra
- Data Lakes
- Lambda Architecture
- Apache Storm

### Level 4: Expert
- Kappa Architecture
- Data Lineage
- Apache Presto
- Data Mesh
- Apache Druid
- Change Data Capture (CDC)
- Medallion Architecture
- Apache Airflow
- Apache Iceberg
- Data Governance
- Data Lakehouse

## Deployment

Deploy to Render.com (free):

1. Create account at [render.com](https://render.com)
2. New Web Service → Connect GitHub repo
3. Settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free
4. Deploy!

## License

MIT
