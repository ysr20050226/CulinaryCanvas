culinary-canvas/
├── config/
│   ├── db.js          # MongoDB connection
│   └── config.js      # Environment variables
├── models/
│   ├── User.js        # User schema
│   └── Recipe.js      # Recipe schema
├── controllers/
│   ├── userController.js  # Auth logic
│   └── recipeController.js # Recipe CRUD logic
├── routes/
│   ├── userRoutes.js      # Auth endpoints
│   └── recipeRoutes.js    # Recipe endpoints
├── middleware/
│   ├── auth.js            # JWT verification middleware
│   └── errorHandler.js    # Central error handling
├── server.js              # Entry point
├── package.json
└── README.md