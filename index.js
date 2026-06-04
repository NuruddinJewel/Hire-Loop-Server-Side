// const dns = require("node:dns");
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// const express = require('express');
// const dotenv = require('dotenv');
// const cors = require('cors');
// const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 5000;
// const uri = process.env.MONGODB_URI;

// app.use(cors());
// app.use(express.json());

// const client = new MongoClient(uri, {
//     serverApi: {
//         version: ServerApiVersion.v1,
//         strict: true,
//         deprecationErrors: true,
//     }
// });

// app.get('/', (req, res) => {
//     res.send('Hello World!')
// })

// async function run() {
//     try {
//         // Connect the client to the server	(optional starting in v4.7)
//         await client.connect();

//         const database = client.db("hireloop");
//         const jobCollection = database.collection("jobs");
//         // api/jobs
//         app.post('/api/jobs', async (req, res) => {
//             const job = req.body;
//             const result = await jobCollection.insertOne(job);
//             res.send(result)

//         })

//         // Send a ping to confirm a successful connection
//         await client.db("admin").command({ ping: 1 });
//         console.log("Pinged your deployment. You successfully connected to MongoDB!");
//     } finally {
//         // Ensures that the client will close when you finish/error
//         // await client.close();
//     }
// }
// run().catch(console.dir);

// app.listen(PORT, () => {
//     console.log(`Example app listening on port ${PORT}`)
// })

//2

// const dns = require("node:dns");
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// const express = require('express');
// const dotenv = require('dotenv');
// const cors = require('cors');
// const { MongoClient, ServerApiVersion } = require('mongodb');

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 5000;
// const uri = process.env.MONGODB_URI;

// app.use(cors());
// app.use(express.json());

// const client = new MongoClient(uri, {
//     serverApi: {
//         version: ServerApiVersion.v1,
//         strict: true,
//         deprecationErrors: true,
//     }
// });

// // Collections
// let jobCollection;

// async function run() {
//     try {
//         await client.connect();

//         const database = client.db("hireloop");
//         jobCollection = database.collection("jobs");

//         await client.db("admin").command({ ping: 1 });
//         console.log("✅ Connected to MongoDB!");

//         // Start server only after DB connected
//         app.listen(PORT, () => {
//             console.log(`🚀 Server running on port ${PORT}`);
//         });

//     } catch (err) {
//         console.error("❌ MongoDB connection failed:", err);
//         process.exit(1);
//     }
// }

// run();

// // ── Routes ──

// app.get('/', (req, res) => {
//     res.send('HireLoop API is running.');
// });

// // POST /api/jobs — Create a new job
// app.post('/api/jobs', async (req, res) => {
//     try {
//         const job = req.body;

//         if (!job.title || !job.recruiterId) {
//             return res.status(400).json({ message: 'Missing required fields: title, recruiterId' });
//         }

//         job.createdAt = new Date();
//         job.status = job.status || 'active';

//         const result = await jobCollection.insertOne(job);
//         res.status(201).json(result);

//     } catch (err) {
//         console.error('POST /api/jobs error:', err);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });

// // GET /api/jobs — Get all active jobs (public)
// app.get('/api/jobs', async (req, res) => {
//     try {
//         const jobs = await jobCollection
//             .find({ status: 'active' })
//             .sort({ createdAt: -1 })
//             .toArray();
//         res.json(jobs);
//     } catch (err) {
//         console.error('GET /api/jobs error:', err);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });

// // GET /api/jobs/recruiter/:recruiterId — Get jobs by recruiter
// app.get('/api/jobs/recruiter/:recruiterId', async (req, res) => {
//     try {
//         const { recruiterId } = req.params;
//         const jobs = await jobCollection
//             .find({ recruiterId })
//             .sort({ createdAt: -1 })
//             .toArray();
//         res.json(jobs);
//     } catch (err) {
//         console.error('GET /api/jobs/recruiter error:', err);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });

// // Graceful shutdown
// process.on('SIGINT', async () => {
//     await client.close();
//     console.log('MongoDB connection closed.');
//     process.exit(0);
// });

//3

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const uri = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json());

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

// Collections
let jobCollection;

async function run() {
    try {
        await client.connect();

        const database = client.db("hireloop");
        jobCollection = database.collection("jobs");

        await client.db("admin").command({ ping: 1 });
        console.log("✅ Connected to MongoDB!");

        // Start server only after DB connected
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });

    } catch (err) {
        console.error("❌ MongoDB connection failed:", err);
        process.exit(1);
    }
}

run();

// ── Routes ──

app.get('/', (req, res) => {
    res.send('HireLoop API is running !!!');
});

// POST /api/jobs — Create a new job
app.post('/api/jobs', async (req, res) => {
    try {
        const job = req.body;

        if (!job.title || !job.recruiterId) {
            return res.status(400).json({ message: 'Missing required fields: title, recruiterId' });
        }

        job.createdAt = new Date();
        job.status = job.status || 'active';

        const result = await jobCollection.insertOne(job);
        res.status(201).json(result);

    } catch (err) {
        console.error('POST /api/jobs error:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Graceful shutdown
process.on('SIGINT', async () => {
    await client.close();
    console.log('MongoDB connection closed.');
    process.exit(0);
});