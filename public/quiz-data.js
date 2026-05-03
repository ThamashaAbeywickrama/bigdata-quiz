// Big Data Quiz - Questions organized by levels with randomized correct answer positions
const levels = {
    1: {
        title: "Level 1: Beginner",
        icon: "💾",
        description: "Big Data Fundamentals & Basics",
        questions: [
            {
                question: "What are the 3 V's of Big Data?",
                options: [
                    "Variety, Validation, Velocity",
                    "Volume, Velocity, Variety",
                    "Volume, Value, Validation",
                    "Velocity, Value, Variety"
                ],
                correct: 1
            },
            {
                question: "What is Hadoop?",
                options: [
                    "A programming language",
                    "A database management system",
                    "A cloud storage service",
                    "An open-source framework for distributed storage and processing"
                ],
                correct: 3
            },
            {
                question: "What does HDFS stand for?",
                options: [
                    "Hadoop Distributed File System",
                    "High-Density File Storage",
                    "Hybrid Data Formatting System",
                    "Hierarchical Database File System"
                ],
                correct: 0
            },
            {
                question: "What is MapReduce?",
                options: [
                    "A data visualization tool",
                    "A type of database",
                    "A compression algorithm",
                    "A programming model for processing large datasets"
                ],
                correct: 3
            },
            {
                question: "Which company originally developed Hadoop?",
                options: [
                    "Yahoo",
                    "Google",
                    "Facebook",
                    "Amazon"
                ],
                correct: 0
            },
            {
                question: "What is the default replication factor in HDFS?",
                options: [
                    "2",
                    "4",
                    "5",
                    "3"
                ],
                correct: 3
            },
            {
                question: "What is a distributed system?",
                options: [
                    "A system with components located on networked computers",
                    "A system where data is stored in one central location",
                    "A backup system for databases",
                    "A cloud-based application"
                ],
                correct: 0
            },
            {
                question: "What is the purpose of the NameNode in Hadoop?",
                options: [
                    "To execute MapReduce jobs",
                    "To compress data",
                    "To store actual data blocks",
                    "To manage the filesystem metadata"
                ],
                correct: 3
            },
            {
                question: "What is batch processing?",
                options: [
                    "Processing data one record at a time",
                    "Processing data in parallel threads",
                    "Processing large volumes of data at scheduled intervals",
                    "Processing data in real-time as it arrives"
                ],
                correct: 2
            },
            {
                question: "Which of these is a NoSQL database?",
                options: [
                    "PostgreSQL",
                    "MySQL",
                    "Oracle",
                    "MongoDB"
                ],
                correct: 3
            },
            {
                question: "What is data warehousing?",
                options: [
                    "Centralized repository for storing integrated data from multiple sources",
                    "Physical storage of hard drives",
                    "A type of cloud storage",
                    "Archiving old data"
                ],
                correct: 0
            },
            {
                question: "What does ETL stand for?",
                options: [
                    "Evaluate, Transfer, Link",
                    "Extract, Transform, Load",
                    "Execute, Test, Launch",
                    "Encrypt, Transmit, Log"
                ],
                correct: 1
            }
        ]
    },
    2: {
        title: "Level 2: Intermediate",
        icon: "🗄️",
        description: "Spark, Data Processing & Storage",
        questions: [
            {
                question: "What is Apache Spark?",
                options: [
                    "A unified analytics engine for large-scale data processing",
                    "A database management system",
                    "A data visualization tool",
                    "A cloud platform"
                ],
                correct: 0
            },
            {
                question: "What advantage does Spark have over MapReduce?",
                options: [
                    "Better security features",
                    "Lower cost",
                    "Easier installation",
                    "In-memory processing making it much faster"
                ],
                correct: 3
            },
            {
                question: "What is an RDD in Spark?",
                options: [
                    "Rapid Data Deployment",
                    "Resilient Distributed Dataset",
                    "Remote Database Driver",
                    "Real-time Data Distributor"
                ],
                correct: 1
            },
            {
                question: "What is the CAP theorem?",
                options: [
                    "A theorem about data compression",
                    "A distributed system can only guarantee 2 of 3: Consistency, Availability, Partition tolerance",
                    "A distributed system can provide Consistency, Availability, and Partition tolerance",
                    "All distributed systems must be Consistent, Available, and Partitioned"
                ],
                correct: 1
            },
            {
                question: "What is Apache Hive used for?",
                options: [
                    "Real-time stream processing",
                    "Machine learning",
                    "Data visualization",
                    "Data warehousing and SQL-like queries on Hadoop"
                ],
                correct: 3
            },
            {
                question: "What is sharding in databases?",
                options: [
                    "Encrypting data",
                    "Backing up data",
                    "Horizontal partitioning of data across multiple servers",
                    "Compressing data"
                ],
                correct: 2
            },
            {
                question: "What is Apache Pig used for?",
                options: [
                    "Data visualization",
                    "Real-time processing",
                    "Database management",
                    "Analyzing large datasets with a high-level scripting language"
                ],
                correct: 3
            },
            {
                question: "What is the purpose of YARN in Hadoop?",
                options: [
                    "Resource management and job scheduling",
                    "Data compression",
                    "Data encryption",
                    "Network security"
                ],
                correct: 0
            },
            {
                question: "What is columnar storage?",
                options: [
                    "Storing data in vertical columns rather than rows",
                    "Storing data in alphabetical order",
                    "Encrypting database columns",
                    "Indexing database columns"
                ],
                correct: 0
            },
            {
                question: "Which format is optimized for Hadoop processing?",
                options: [
                    "CSV",
                    "JSON",
                    "XML",
                    "Parquet"
                ],
                correct: 3
            },
            {
                question: "What is data partitioning?",
                options: [
                    "Dividing data into smaller, manageable segments",
                    "Encrypting sensitive data",
                    "Compressing large files",
                    "Backing up databases"
                ],
                correct: 0
            },
            {
                question: "What is Apache HBase?",
                options: [
                    "A SQL database",
                    "A data visualization tool",
                    "A NoSQL database modeled after Google's Bigtable",
                    "A machine learning framework"
                ],
                correct: 2
            }
        ]
    },
    3: {
        title: "Level 3: Advanced",
        icon: "⚡",
        description: "Streaming & Real-time Processing",
        questions: [
            {
                question: "What is Apache Kafka?",
                options: [
                    "A distributed streaming platform",
                    "A database system",
                    "A machine learning library",
                    "A data visualization tool"
                ],
                correct: 0
            },
            {
                question: "What is the difference between batch and stream processing?",
                options: [
                    "Batch processes data in real-time, stream processes periodically",
                    "There is no difference",
                    "Batch is faster than stream",
                    "Batch processes large volumes periodically, stream processes data in real-time"
                ],
                correct: 3
            },
            {
                question: "What is Apache Flink?",
                options: [
                    "A batch processing framework",
                    "A stateful stream processing framework",
                    "A database management system",
                    "A data compression tool"
                ],
                correct: 1
            },
            {
                question: "What is eventual consistency?",
                options: [
                    "Data is always consistent",
                    "Data is never consistent",
                    "Data becomes consistent after some time if no new updates",
                    "Data is consistent only during transactions"
                ],
                correct: 2
            },
            {
                question: "What is Apache Cassandra?",
                options: [
                    "A distributed NoSQL database designed for high availability",
                    "A relational database",
                    "A data warehouse",
                    "A stream processing engine"
                ],
                correct: 0
            },
            {
                question: "What is a data lake?",
                options: [
                    "A backup storage system",
                    "A type of relational database",
                    "A data compression technique",
                    "A centralized repository storing raw data in native format"
                ],
                correct: 3
            },
            {
                question: "What is the Lambda architecture?",
                options: [
                    "A cloud computing model",
                    "A type of database",
                    "A data processing architecture combining batch and stream processing",
                    "A security protocol"
                ],
                correct: 2
            },
            {
                question: "What is Apache Storm used for?",
                options: [
                    "Data warehousing",
                    "Batch processing",
                    "Data visualization",
                    "Real-time stream processing"
                ],
                correct: 3
            },
            {
                question: "What is Spark Streaming?",
                options: [
                    "A module for processing live data streams",
                    "A database connector",
                    "A visualization library",
                    "A compression algorithm"
                ],
                correct: 0
            },
            {
                question: "What is window processing in streaming?",
                options: [
                    "Processing data in the Windows operating system",
                    "Processing data through a GUI",
                    "Processing compressed data",
                    "Processing data in time-based or count-based chunks"
                ],
                correct: 3
            },
            {
                question: "What is Apache ZooKeeper?",
                options: [
                    "A coordination service for distributed applications",
                    "A database management system",
                    "A machine learning framework",
                    "A data compression tool"
                ],
                correct: 0
            },
            {
                question: "What is back pressure in streaming systems?",
                options: [
                    "Data backup mechanism",
                    "A type of database index",
                    "Network latency",
                    "Mechanism to handle when consumers can't keep up with producers"
                ],
                correct: 3
            }
        ]
    },
    4: {
        title: "Level 4: Expert",
        icon: "🚀",
        description: "Advanced Architectures & Optimization",
        questions: [
            {
                question: "What is the Kappa architecture?",
                options: [
                    "A simplified architecture using only stream processing",
                    "A batch processing framework",
                    "A type of database",
                    "A security model"
                ],
                correct: 0
            },
            {
                question: "What is data lineage?",
                options: [
                    "The chronological order of data storage",
                    "Data compression history",
                    "Database version control",
                    "Tracking data flow from origin through transformations to destination"
                ],
                correct: 3
            },
            {
                question: "What is Apache Presto?",
                options: [
                    "A distributed SQL query engine for big data",
                    "A NoSQL database",
                    "A stream processing framework",
                    "A machine learning library"
                ],
                correct: 0
            },
            {
                question: "What is data mesh?",
                options: [
                    "A network topology",
                    "A type of database",
                    "A decentralized data architecture treating data as a product",
                    "A compression algorithm"
                ],
                correct: 2
            },
            {
                question: "What is Apache Druid?",
                options: [
                    "A real-time analytics database for OLAP queries",
                    "A batch processing framework",
                    "A machine learning tool",
                    "A data migration tool"
                ],
                correct: 0
            },
            {
                question: "What is change data capture (CDC)?",
                options: [
                    "Backing up databases",
                    "Compressing data",
                    "Encrypting data changes",
                    "Identifying and tracking changes in source data"
                ],
                correct: 3
            },
            {
                question: "What is the medallion architecture in data lakes?",
                options: [
                    "A security framework",
                    "Bronze, Silver, Gold layers for progressive data refinement",
                    "A backup strategy",
                    "A compression technique"
                ],
                correct: 1
            },
            {
                question: "What is Apache Airflow?",
                options: [
                    "A stream processing engine",
                    "A database management system",
                    "A data visualization tool",
                    "A workflow orchestration platform for data pipelines"
                ],
                correct: 3
            },
            {
                question: "What is materialized view?",
                options: [
                    "A virtual table",
                    "A temporary table",
                    "A database backup",
                    "A physical copy of query results stored for faster access"
                ],
                correct: 3
            },
            {
                question: "What is Apache Iceberg?",
                options: [
                    "A table format for huge analytic datasets",
                    "A stream processing framework",
                    "A database system",
                    "A data compression tool"
                ],
                correct: 0
            },
            {
                question: "What is data governance?",
                options: [
                    "Database administration",
                    "Managing data availability, usability, integrity, and security",
                    "Data backup procedures",
                    "Network security"
                ],
                correct: 1
            },
            {
                question: "What is the difference between data lake and data lakehouse?",
                options: [
                    "No difference",
                    "Data lake is newer technology",
                    "Lakehouse is smaller",
                    "Lakehouse combines lake storage with warehouse capabilities like ACID transactions"
                ],
                correct: 3
            }
        ]
    }
};
