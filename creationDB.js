const Sequelize = require('sequelize');


// Option 3: Passing parameters separately (other dialects)
const sequelize = new Sequelize('api_recette', 'root', 'password', {
    host: 'localhost',
    dialect: 'mysql' /* one of 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql' | 'db2' | 'snowflake' | 'oracle' */
});
try {
    sequelize.authenticate();
    console.log('Connection has been established successfully.');


} catch (error) {
    console.error('Unable to connect to the database:', error);
}


const User = sequelize.define('users', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    uuid: {
        type: Sequelize.STRING,
        defaultValue: Sequelize.UUIDV4,
        unique: true,
        allowNull: false
    },
    firstName: {
        type: Sequelize.STRING,
        allowNull: false
    },
    lastName: {
        type: Sequelize.STRING,
        allowNull: false
    },
    email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: Sequelize.STRING,
        allowNull: false
    }
}, {
    // Other model options go here
});

const recipe = sequelize.define('recipes', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    uuid_recipe: {
        type: Sequelize.STRING,
        defaultValue: Sequelize.UUIDV4,
        unique: true,
        allowNull: false
    },
    title: {
        type: Sequelize.STRING,
        allowNull: false
    },
    ingredients: {
        type: Sequelize.TEXT,
        allowNull: false
    },
    instructions: {
        type: Sequelize.TEXT,
        allowNull: false
    },
    userId: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
            model: User,
            key: 'uuid'
        }
    },
    nbr_persons: {
        type: Sequelize.INTEGER,
        allowNull: false
    }
}, {
    // Other model options go here
});

const recipe_likes = sequelize.define('recipe_likes', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    recipeUuid: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
            model: recipe,
            key: 'uuid_recipe',
             onDelete: 'CASCADE'
        }
    },
    userUUidLike: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
            model: User,
            key: 'uuid',
             onDelete: 'CASCADE'
        }
    }
}, {
    // Other model options go here
});

const favorite_recipes = sequelize.define('favorite_recipes', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    recipeUuidFav: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
            model: recipe,
            key: 'uuid_recipe',
             onDelete: 'CASCADE'
        }
    },
    userUUidFav: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
            model: User,
            key: 'uuid',
             onDelete: 'CASCADE'
        }
    }
}, {
    // Other model options go here
});





sequelize.sync()
    .then(() => {
        //console.log('Database & tables created!');
        return sequelize;
    }
    )
    .catch((error) => {
        throw new Error('Unable to create tables : ' + error);
    });

module.exports = { User, recipe, recipe_likes, favorite_recipes };