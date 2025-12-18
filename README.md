# PennBook - Social Network Platform

A full-stack social networking application built with Node.js, Express, DynamoDB, and Apache Spark.

## Features Implemented

### Core Features
- **User Registration & Authentication** - Email validation, date formatting, interest selection, secure password storage (salted & hashed)
- **Account Management** - Change affiliation, interests, profile picture, email, password, account visibility, and account deletion
- **User Walls & Feeds** - Posts, status updates, and comments visible on home pages and friend pages
- **Search** - Auto-complete user search with prefix matching (up to 5 suggestions)
- **Friends System** - View online friends, friend visualizer displaying friends and friends-of-friends within same institution
- **Dynamic Content** - Auto-refreshing walls, friend lists, group lists, news feeds on 15-second intervals
- **Real-time Chat** - Persistent messaging, group chats, chat invites, consistent message ordering
- **News Feed** - Personalized article recommendations using adsorption algorithm based on user likes, friends, and interests
- **News Search** - Keyword-based article search

### Extra Credit Features
- **User Privacy** - Public/private account toggle affecting friend request behavior
- **Friend Requests** - Required for private accounts, optional for public accounts
- **Profile Pictures** - Upload and display on account settings and user pages
- **Image Posts** - Attach images to posts
- **Groups** - Public/private group feeds with membership management and approval system

## Tech Stack
- **Backend**: Node.js, Express.js
- **Database**: AWS DynamoDB
- **Big Data**: Apache Spark via Livy for news recommendations
- **Frontend**: EJS templates, JavaScript
- **Visualization**: JIT (JavaScript InfoVis Toolkit) for friend graph

## Project Structure

```
├── app.js                 # Main application entry point
├── loader.js              # DynamoDB table initialization
├── models/                # Data access layer
│   ├── chats.js
│   ├── news.js
│   ├── posts.js
│   └── users.js
├── routes/                # API routes
│   ├── chats.js
│   ├── news.js
│   ├── posts.js
│   └── users.js
├── views/                 # EJS templates
├── news/                  # News service modules
│   ├── newsFeedService.js
│   ├── newsLoader.js
│   ├── newsSearch.js
│   └── sparkIntegration.js
├── src/main/java/         # Spark/Livy jobs (Java)
├── public/                # Static assets
├── friend_visualizer/     # Graph visualization
└── utils/                 # Utilities (file upload)
```

## Setup Instructions

### Basic Setup
```bash
npm install
node loader.js           # Creates DynamoDB tables
node news/newsLoader.js  # Populates news tables
node app.js              # Starts the server
```

### News Recommendation Spark Job

The recommendation system uses Apache Spark via Livy to compute personalized article weights.

**Prerequisites:**
- Java 8+
- Maven
- AWS EMR cluster with Livy enabled
- AWS credentials configured

**Steps:**
1. Build the JAR:
   ```bash
   mvn clean package
   ```

2. Start EMR cluster with Spark and Livy

3. Set environment variable:
   ```bash
   export LIVY_URL=http://<emr-master-dns>:8998/
   ```

4. The Spark job runs automatically:
   - On application startup
   - Hourly thereafter
   - When users update their interests

## Architecture Highlights

- **Scalable Design**: DynamoDB for horizontal scaling, Spark for distributed processing
- **Security**: Password hashing with salt, authentication/authorization checks throughout
- **Real-time Updates**: Polling-based dynamic content refresh
- **Graph Algorithm**: Adsorption algorithm for personalized news recommendations based on social graph

## License
This project was built for educational purposes.
