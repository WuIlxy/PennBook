/**
 * PennBook - Main Application Entry Point
 * Express.js server with session management, static file serving,
 * and integration with news feed and Spark recommendation services.
 */
const express = require('express');
const chatRoutes = require('./routes/chats.js');
const newsRoutes = require('./routes/news.js');
const postRoutes = require('./routes/posts.js');
const userRoutes = require('./routes/users.js');
const feedService = require('./news/newsFeedService.js');
const sparkIntegration = require('./news/sparkIntegration.js');
const path = require('path');
const app = express();
const session = require('express-session');

// Middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Session configuration
app.use(session({
    secret: 'your-secret-key-here',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }
}));

// ============================================
// FRONTEND PAGE ROUTES
// ============================================

app.get('/', userRoutes.logIn);
app.get('/login', userRoutes.logIn);
app.get('/signup', userRoutes.signup);
app.get('/home', userRoutes.home);
app.get('/account', userRoutes.account);
app.get('/friendvisualizer', userRoutes.friendVisualizer);
app.get('/friends', userRoutes.friends);
app.get('/news', userRoutes.news);
app.get('/user', userRoutes.user);
app.get('/createpost', userRoutes.createPost);
app.get('/createcomment', userRoutes.createComment);
app.get('/chats', userRoutes.chats);
app.get('/chat', userRoutes.chat);
app.get('/chatinvites', userRoutes.chatInvites);
app.get('/createchat', userRoutes.createChat);
app.get('/logout', userRoutes.logoutFrontend);
app.get('/groups', postRoutes.groups);
app.get('/group', postRoutes.group);
app.get('/creategroup', postRoutes.createGroupFrontend);
app.get('/creategroupcomment', postRoutes.createGroupComment);
app.get('/creategrouppost', postRoutes.createGroupPost);
app.get('/grouprequests', postRoutes.groupRequests);

// ============================================
// AUTHENTICATION API ENDPOINTS
// ============================================

app.post('/api/auth/checklogin', userRoutes.checkLogin);
app.post('/api/auth/logout', userRoutes.logout);

// ============================================
// USER API ENDPOINTS
// ============================================

// Friend visualization
app.get('/api/users/friends/visualization', userRoutes.visualizeFriends);
app.get('/api/users/friends/visualization/:userId', userRoutes.visualizeFriends);

// Friend requests
app.post('/api/users/friends/requests', userRoutes.createFriendRequest);
app.get('/api/users/friends/requests', userRoutes.getFriendRequest);
app.get('/api/users/friends/requests/all', userRoutes.getUserFriendRequests);
app.delete('/api/users/friends/requests', userRoutes.deleteFriendRequest);
app.delete('/api/users/friends/requests/reject', userRoutes.rejectFriendRequest);

// Friendships
app.post('/api/users/friends', userRoutes.createFriendship);
app.get('/api/users/friends', userRoutes.getFriendship);
app.get('/api/users/friends/:id', userRoutes.getFriendsByUserId);
app.delete('/api/users/friends', userRoutes.deleteFriendship);

// User search
app.get('/api/users/search', userRoutes.searchForUsers);
app.get('/api/users/username/:username', userRoutes.getAccountByUsername);

// Current user
app.get('/api/users/current', userRoutes.getCurrentUser);

// Profile updates
app.put('/api/users/affiliation', userRoutes.updateAffiliation);
app.put('/api/users/email', userRoutes.updateEmail);
app.put('/api/users/password', userRoutes.updatePassword);
app.post('/api/users/profile-picture', userRoutes.uploadProfilePicture);
app.put('/api/users/privacy', userRoutes.togglePrivacy);

// User CRUD
app.post('/api/users', userRoutes.createAccount);
app.get('/api/users/:id', userRoutes.getAccount);
app.delete('/api/users', userRoutes.deleteAccount);

// ============================================
// NEWS API ENDPOINTS
// ============================================

app.get('/api/news/feed', newsRoutes.getUserFeed);
app.get('/api/news/search', newsRoutes.searchArticles);
app.get('/api/news/suggestions', newsRoutes.getSearchSuggestions);

app.get('/api/news/interests', newsRoutes.getUserInterests);
app.post('/api/news/interests', newsRoutes.addInterest);
app.delete('/api/news/interests/:newsType', newsRoutes.deleteInterest);

app.post('/api/news/like/:articleId', newsRoutes.likeArticle);
app.delete('/api/news/like/:articleId', newsRoutes.unlikeArticle);
app.get('/api/news/likes', newsRoutes.getLikedArticles);

app.get('/api/news/categories', newsRoutes.getCategories);

// ============================================
// POST API ENDPOINTS
// ============================================

// Comments
app.get('/api/posts/comments/post/:id', postRoutes.getCommentsByPost);
app.post('/api/posts/comments/', postRoutes.createComment);
app.get('/api/posts/comments/:id', postRoutes.getComment);
app.put('/api/posts/comments', postRoutes.updateComment);
app.delete('/api/posts/comments/:id', postRoutes.deleteComment);

// Wall posts
app.post('/api/posts/wall/friends', postRoutes.addPostToFriendWalls);
app.get('/api/posts/wall/:id', postRoutes.getWallByUserId);

// Posts
app.post('/api/posts', postRoutes.createPost);
app.post('/api/posts/with-image', postRoutes.createPostWithImage);
app.get('/api/posts/:id', postRoutes.getPost);
app.put('/api/posts', postRoutes.updatePost);
app.delete('/api/posts/:id', postRoutes.deletePost);
app.post('/api/posts/tag', postRoutes.tagUser);

// ============================================
// GROUP API ENDPOINTS
// ============================================

// Group requests
app.get('/api/groups/requests/all', postRoutes.getAllGroupRequests);
app.post('/api/groups/requests', postRoutes.createGroupRequest);
app.get('/api/groups/requests', postRoutes.getGroupRequest);
app.delete('/api/groups/requests', postRoutes.deleteGroupRequest);

// Group membership
app.post('/api/groups/members', postRoutes.addGroupMember);
app.get('/api/groups/members', postRoutes.getGroupMember);
app.delete('/api/groups/members', postRoutes.deleteGroupMember);

// Group posts
app.post('/api/groups/posts', postRoutes.addGroupPost);
app.post('/api/groups/posts/with-image', postRoutes.addGroupPostWithImage);
app.post('/api/groups/posts/comments', postRoutes.addGroupComment);
app.get('/api/groups/posts/all', postRoutes.getGroupPosts);
app.get('/api/groups/posts', postRoutes.getGroupPost);
app.delete('/api/groups/posts', postRoutes.deleteGroupPost);

// Groups
app.post('/api/groups', postRoutes.createGroup);
app.get('/api/groups/all/member', postRoutes.getAllMemberGroups);
app.get('/api/groups/all', postRoutes.getAllGroups);
app.get('/api/groups/:id', postRoutes.getGroup);

// ============================================
// CHAT API ENDPOINTS
// ============================================

// Chat invites
app.post('/api/chats/invites', chatRoutes.createChatInvite);
app.get('/api/chats/invites', chatRoutes.getUserChatInvites);
app.delete('/api/chats/invites/reject', chatRoutes.rejectChatInvite);
app.delete('/api/chats/invites', chatRoutes.deleteChatInvite);

// Chat messages
app.post('/api/chats/messages', chatRoutes.createChatMessage);
app.get('/api/chats/messages/:id', chatRoutes.getChatMessage);
app.get('/api/chats/messages/chat/:id', chatRoutes.getChatMessagesByChat);

// Chat members
app.get('/api/chats/member/chat/:id', chatRoutes.checkChatMember);
app.get('/api/chats/members', chatRoutes.getChatMembers);
app.get('/api/chats/users/:id', chatRoutes.getUsersByChat);
app.post('/api/chats/member', chatRoutes.addChatMember);
app.delete('/api/chats/member', chatRoutes.removeChatMember);

// Chats
app.get('/api/chats/user', chatRoutes.getChatsByUser);
app.post('/api/chats', chatRoutes.createChat);
app.get('/api/chats/:id', chatRoutes.getChat);
app.delete('/api/chats', chatRoutes.deleteChat);

// ============================================
// SERVICES STARTUP
// ============================================

// Start the feed update service (hourly updates)
feedService.startFeedUpdateService();

// Start the Spark integration service (computes recommendation weights)
sparkIntegration.startSparkJobService();

// Start server
app.listen(8080);
console.log('Server running on port 8080. Now open http://localhost:8080/ in your browser!');
